#!/usr/bin/env python3
"""
Hero Wars Universe Scraper
Parses https://www.hero-wars.com/universe/en/heroes/ and extracts comprehensive information
for every hero into a structured JSON file.
"""

import concurrent.futures
import json
import os
import re
import sys
import time
import urllib.request
from bs4 import BeautifulSoup

BASE_URL = "https://www.hero-wars.com"
HEROES_LIST_URL = f"{BASE_URL}/universe/en/heroes/"
USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"

PET_NAMES = {
    "fenris": "Fenris",
    "oliver": "Oliver",
    "merlin": "Merlin",
    "mara": "Mara",
    "cain": "Cain",
    "albus": "Albus",
    "axel": "Axel",
    "biscuit": "Biscuit",
    "khorus": "Khorus",
    "vex": "Vex"
}


def fetch_url(url, timeout=15):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8")


def parse_heroes_list(html):
    soup = BeautifulSoup(html, "html.parser")
    heroes_summary = []
    
    char_nodes = soup.select(".characters a.char-node")
    for node in char_nodes:
        hero_id = node.get("id", "").strip()
        href = node.get("href", "").strip()
        full_url = f"{BASE_URL}{href}" if href.startswith("/") else href
        
        name_elem = node.select_one(".char-name")
        name = name_elem.get_text(strip=True) if name_elem else hero_id.replace("_", " ").title()
        
        pic_elem = node.select_one(".char-picture")
        avatar_url = pic_elem.get("src") if pic_elem else None
        
        classes = node.get("class", [])
        roles = []
        for c in classes:
            if c in ("mage", "warrior", "tank", "marksman", "support", "healer", "control"):
                roles.append(c.capitalize())
            elif c.startswith("sub_"):
                roles.append(c[4:].capitalize())
        
        heroes_summary.append({
            "id": hero_id,
            "name": name,
            "url": full_url,
            "avatar_url": avatar_url,
            "roles": roles
        })
    return heroes_summary


def extract_js_data(html):
    """
    Find and download bottom JS bundle to extract Webpack module 122902 (hero metadata)
    and module 46712 (pet epic image mappings).
    """
    js_heroes_map = {}
    pet_images_map = {}
    
    # Find script tags in the page
    script_srcs = re.findall(r'<script\s+src="([^"]+)"', html)
    target_js_urls = [s for s in script_srcs if "hwlandings-a.akamaihd.net" in s and s.endswith(".js")]
    
    for js_url in target_js_urls:
        try:
            js_content = fetch_url(js_url, timeout=15)
        except Exception:
            continue
        
        # Check for module 122902
        if "122902" in js_content and not js_heroes_map:
            m = re.search(r'122902:e=>\{\"use strict\";e\.exports=JSON\.parse\(\'([^\']+)\'\)', js_content)
            if m:
                raw_json = m.group(1).encode("utf-8").decode("unicode-escape")
                data = json.loads(raw_json)
                for h in data.get("heroes", []):
                    if "name" in h:
                        js_heroes_map[h["name"]] = h
        
        # Check for module 46712 (pet epic hero images)
        if "46712" in js_content and not pet_images_map:
            for pet_id in PET_NAMES:
                pm = re.search(rf'\./{pet_id}/epic-hero\.webp\":(\d+)', js_content)
                if pm:
                    mod_id = pm.group(1)
                    im = re.search(rf'{mod_id}:e=>\{{\"use strict\";e\.exports=\"([^\"]+)\"}}', js_content)
                    if im:
                        pet_images_map[pet_id] = im.group(1)
    
    return js_heroes_map, pet_images_map


def parse_hero_page(hero_summary, page_html, js_hero_data=None, pet_images_map=None):
    soup = BeautifulSoup(page_html, "html.parser")
    pet_images_map = pet_images_map or {}
    js_hero_data = js_hero_data or {}
    
    hero_id = hero_summary["id"]
    
    # Name & Subtitle
    name_elem = soup.select_one("h1.hero-name.main-name")
    name = name_elem.get_text(strip=True) if name_elem else hero_summary["name"]
    
    title_elem = soup.select_one(".hero-name-sub")
    title = title_elem.get_text(strip=True) if title_elem else "Hero"
    
    # Class / Roles
    main_class_elem = soup.select_one(".hero-stats .class-node .main-class")
    main_role = main_class_elem.get_text(strip=True) if main_class_elem else None
    
    sub_class_elem = soup.select_one(".hero-stats .class-node .sub-class")
    sub_role = None
    if sub_class_elem:
        sub_role = sub_class_elem.get_text(strip=True).lstrip("/").strip()
    
    all_roles = []
    if main_role:
        all_roles.append(main_role)
    if sub_role:
        all_roles.append(sub_role)
    if not all_roles:
        all_roles = hero_summary.get("roles", [])
    
    # Position
    pos_elem = soup.select_one(".hero-stats .position")
    position_text = pos_elem.get_text(strip=True) if pos_elem else None
    position_slug = js_hero_data.get("position")
    
    # Main Stat
    main_stat_elem = soup.select_one(".hero-stats .main-stat")
    main_stat = main_stat_elem.get_text(strip=True) if main_stat_elem else js_hero_data.get("main_stat", "").capitalize()
    
    # Bio / Story
    bio_elem = soup.select_one(".hero-short-des")
    bio = bio_elem.get_text("\n\n", strip=True) if bio_elem else None
    
    # Images
    avatar_url = hero_summary.get("avatar_url")
    
    epic_elem = soup.select_one(".hero-img img.hero-epic")
    epic_art_url = epic_elem.get("src") if epic_elem else None
    
    def_skin_style = soup.find("style", string=re.compile(r"hero-def-skin"))
    default_skin_art_url = None
    if def_skin_style and def_skin_style.string:
        sm = re.search(r"url\((.*?)\)", def_skin_style.string)
        if sm:
            default_skin_art_url = sm.group(1).strip("\"'")
    
    # Maximum Stats
    stats_raw = {}
    stats_numeric = {}
    for node in soup.select(".hero-full-stats .stats-nodes .node"):
        spans = node.find_all("span")
        if len(spans) >= 2:
            s_name = spans[0].get_text(strip=True)
            s_val = spans[1].get_text(strip=True)
            stats_raw[s_name] = s_val
            clean = s_val.replace(" ", "").replace(",", "")
            if clean.isdigit():
                stats_numeric[s_name] = int(clean)
            else:
                try:
                    stats_numeric[s_name] = float(clean)
                except ValueError:
                    stats_numeric[s_name] = s_val
    
    # Skills
    skills = []
    for idx, sn in enumerate(soup.select(".skill-cards .skill-node")):
        s_name_elem = sn.select_one(".skill-name")
        s_name = s_name_elem.get_text(strip=True) if s_name_elem else f"Skill {idx+1}"
        s_classes = [c for c in s_name_elem.get("class", []) if c not in ("skill-name", "f-tobi")] if s_name_elem else []
        s_id = s_classes[0] if s_classes else f"skill_{idx+1}"
        
        s_des_elem = sn.select_one(".skill-des")
        s_des = s_des_elem.get_text("\n\n", strip=True) if s_des_elem else ""
        
        img_elem = sn.select_one(f".skill-selector .img-container.skill{idx} img.skill-img") or \
                   sn.select_one(".skill-selector .img-container.active img.skill-img") or \
                   sn.select_one("img.skill-img")
        icon_url = img_elem.get("src") if img_elem else None
        
        vid_elem = sn.select_one("video source")
        video_url = vid_elem.get("src") if vid_elem else None
        
        bonuses = []
        for b in sn.select(".skill-bonus"):
            b_stat = b.select_one(".skill-stat")
            b_val = b.select_one(".skill-additional")
            if b_stat or b_val:
                bonuses.append({
                    "stat": b_stat.get_text(strip=True).rstrip(":") if b_stat else "",
                    "value": b_val.get_text(strip=True) if b_val else ""
                })
        
        skills.append({
            "id": s_id,
            "name": s_name,
            "description": s_des,
            "icon_url": icon_url,
            "video_url": video_url,
            "bonuses": bonuses
        })
    
    # Skins
    skin_buttons = soup.select(".skin-selector .skin-btn")
    skin_names = {}
    for btn in skin_buttons:
        btn_classes = [c for c in btn.get("class", []) if c != "skin-btn"]
        btn_name = btn.get_text(strip=True)
        if btn_classes:
            skin_names[btn_classes[0]] = btn_name
            
    skins = []
    for s in soup.select(".skins-container .skin"):
        classes = [c for c in s.get("class", []) if c != "skin"]
        skin_id = classes[0] if classes else ""
        skin_name = skin_names.get(skin_id, skin_id.replace("_", " ").title())
        img = s.select_one(".skin-img")
        img_url = img.get("src") if img else None
        
        bonuses = []
        for b in s.select(".skin-text .bonus"):
            stat = b.select_one(".stat")
            num = b.select_one(".num")
            if stat or num:
                bonuses.append({
                    "stat": stat.get_text(strip=True).rstrip(":") if stat else "",
                    "value": num.get_text(strip=True) if num else ""
                })
        skins.append({
            "id": skin_id,
            "name": skin_name,
            "image_url": img_url,
            "bonuses": bonuses
        })
        
    # Artifacts
    artifacts = []
    for a in soup.select(".artifacts-nodes .item-node"):
        classes = [c for c in a.get("class", []) if c != "item-node"]
        art_id = classes[0] if classes else ""
        art_name_elem = a.select_one(".item-name")
        art_name = art_name_elem.get_text(strip=True) if art_name_elem else art_id.replace("_", " ").title()
        img = a.select_one(".item-img")
        img_url = img.get("src") if img else None
        
        bonuses = []
        for b in a.select(".bonus-container"):
            b_name = b.select_one(".bonus-name")
            b_stat = b.select_one(".bonus-stat")
            if b_name or b_stat:
                bonuses.append({
                    "name": b_name.get_text(strip=True) if b_name else "",
                    "value": b_stat.get_text(strip=True) if b_stat else ""
                })
        artifacts.append({
            "id": art_id,
            "name": art_name,
            "icon_url": img_url,
            "bonuses": bonuses
        })
    
    # Patronage Pets
    patronage_pet_ids = js_hero_data.get("patronage", [])
    patronage_pets = []
    for pet_id in patronage_pet_ids:
        patronage_pets.append({
            "id": pet_id,
            "name": PET_NAMES.get(pet_id, pet_id.replace("_", " ").title()),
            "icon_url": pet_images_map.get(pet_id),
            "url": f"{BASE_URL}/universe/en/pets/{pet_id}/"
        })
        
    # Gallery Artworks
    gallery = []
    for img in soup.select(".container.art .arts img"):
        src = img.get("src")
        if src and src not in gallery:
            gallery.append(src)
            
    # Extra data from JS metadata
    special_faction = js_hero_data.get("special")
    community_data = js_hero_data.get("community")
    media_data = js_hero_data.get("media")
    timer_data = js_hero_data.get("timer")
    
    hero_record = {
        "id": hero_id,
        "name": name,
        "title": title,
        "url": hero_summary["url"],
        "avatar_url": avatar_url,
        "epic_art_url": epic_art_url,
        "default_skin_art_url": default_skin_art_url,
        "roles": all_roles,
        "main_role": main_role,
        "sub_role": sub_role,
        "position": {
            "description": position_text,
            "slug": position_slug
        },
        "main_stat": main_stat,
        "special_faction": special_faction,
        "bio": bio,
        "maximum_stats": {
            "formatted": stats_raw,
            "values": stats_numeric
        },
        "skills": skills,
        "skins": skins,
        "artifacts": artifacts,
        "patronage_pets": patronage_pets,
        "gallery": gallery
    }
    
    if community_data:
        hero_record["community_guides"] = community_data
    if media_data:
        hero_record["media"] = media_data
    if timer_data:
        hero_record["event_timer"] = timer_data
        
    return hero_record


def main():
    print(f"Fetching heroes list from {HEROES_LIST_URL}...")
    start_time = time.time()
    list_html = fetch_url(HEROES_LIST_URL)
    heroes_summary = parse_heroes_list(list_html)
    print(f"Found {len(heroes_summary)} heroes on the list page.")
    
    # We fetch one hero page first to inspect script tags and get JS metadata
    print("Fetching initial hero page to extract JS bundle metadata...")
    first_hero_html = fetch_url(heroes_summary[0]["url"])
    js_heroes_map, pet_images_map = extract_js_data(first_hero_html)
    print(f"Extracted JS metadata for {len(js_heroes_map)} heroes and {len(pet_images_map)} pet image mappings.")
    
    # Fetch all hero pages concurrently
    print(f"Fetching detailed pages for all {len(heroes_summary)} heroes...")
    hero_pages_html = {}
    
    def fetch_hero(h):
        try:
            return h["id"], fetch_url(h["url"])
        except Exception as e:
            print(f"Error fetching {h['id']}: {e}", file=sys.stderr)
            return h["id"], None

    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(fetch_hero, h) for h in heroes_summary]
        for f in concurrent.futures.as_completed(futures):
            hid, html = f.result()
            if html:
                hero_pages_html[hid] = html

    print(f"Successfully downloaded {len(hero_pages_html)} / {len(heroes_summary)} hero pages.")
    
    # Parse each hero
    all_heroes = []
    for h in heroes_summary:
        hid = h["id"]
        if hid in hero_pages_html:
            record = parse_hero_page(
                h,
                hero_pages_html[hid],
                js_hero_data=js_heroes_map.get(hid),
                pet_images_map=pet_images_map
            )
            all_heroes.append(record)
        else:
            print(f"Warning: Missing HTML for hero {hid}", file=sys.stderr)

    output_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "heroes.json")
    
    result_data = {
        "metadata": {
            "source_url": HEROES_LIST_URL,
            "total_heroes": len(all_heroes),
            "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
        },
        "heroes": all_heroes
    }
    
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(result_data, f, ensure_ascii=False, indent=2)
        
    elapsed = time.time() - start_time
    print(f"Done in {elapsed:.2f}s! Exported {len(all_heroes)} heroes to {output_path}")
    print(f"File size: {os.path.getsize(output_path) / 1024:.1f} KB")


if __name__ == "__main__":
    main()
