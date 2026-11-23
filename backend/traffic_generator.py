#!/usr/bin/env python3
"""
Global Honeypot Network - Attack Telemetry Traffic Generator
Usage:
    python backend/traffic_generator.py                 # Send 1 random attack hit
    python backend/traffic_generator.py --count 5       # Send 5 attack hits with interval
    python backend/traffic_generator.py --stream        # Continuous live attack stream
    python backend/traffic_generator.py --burst 10      # Trigger batch burst of 10 attacks
    python backend/traffic_generator.py --reset         # Reset telemetry to baseline
"""

import sys
import time
import json
import random
import argparse
import urllib.request
import urllib.error

ENDPOINT_DEFAULT = "http://localhost:3000/api/telemetry"
ENDPOINT_SIMULATE = "http://localhost:3000/api/telemetry/simulate"

ATTACK_PRESETS = [
    {
        "service": "SSH",
        "targetNode": "ssh-01",
        "pattern": "CVE-2024-6387 regreSSHion memory corruption probe",
        "cveOrType": "regreSSHion",
        "severity": "CRITICAL",
    },
    {
        "service": "HTTP/HTTPS",
        "targetNode": "web-01",
        "pattern": "Log4Shell JNDI injection string ${jndi:ldap://...}",
        "cveOrType": "CVE-2021-44228",
        "severity": "CRITICAL",
    },
    {
        "service": "RDP",
        "targetNode": "rdp-01",
        "pattern": "CredSSP brute force credential spraying",
        "cveOrType": "Brute Force",
        "severity": "HIGH",
    },
    {
        "service": "Telnet",
        "targetNode": "telnet-01",
        "pattern": "Mirai Botnet default login attempt (admin:admin)",
        "cveOrType": "Mirai v2",
        "severity": "HIGH",
    },
    {
        "service": "MySQL",
        "targetNode": "mysql-01",
        "pattern": "SQL injection union select authentication bypass",
        "cveOrType": "SQL Injection",
        "severity": "WARNING",
    },
    {
        "service": "FTP",
        "targetNode": "ftp-01",
        "pattern": "SITE EXEC command execution buffer test",
        "cveOrType": "CVE-2023-3824",
        "severity": "WARNING",
    },
]

COUNTRIES = [
    {"name": "China", "code": "CN", "ipRange": "114.119."},
    {"name": "Russia", "code": "RU", "ipRange": "185.220."},
    {"name": "United States", "code": "US", "ipRange": "198.51."},
    {"name": "Netherlands", "code": "NL", "ipRange": "45.146."},
    {"name": "Brazil", "code": "BR", "ipRange": "177.129."},
    {"name": "Germany", "code": "DE", "ipRange": "194.36."},
    {"name": "Singapore", "code": "SG", "ipRange": "103.116."},
    {"name": "Indonesia", "code": "ID", "ipRange": "103.247."},
]

def generate_random_payload():
    preset = random.choice(ATTACK_PRESETS)
    country = random.choice(COUNTRIES)
    random_ip = f"{country['ipRange']}{random.randint(1, 254)}.{random.randint(1, 254)}"
    return {
        "service": preset["service"],
        "targetNode": preset["targetNode"],
        "severity": preset["severity"],
        "pattern": preset["pattern"],
        "cveOrType": preset["cveOrType"],
        "sourceIp": random_ip,
        "country": country["name"],
        "countryCode": country["code"],
    }

def send_attack(endpoint=ENDPOINT_DEFAULT, payload=None):
    if payload is None:
        payload = generate_random_payload()
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        endpoint,
        data=data,
        headers={"Content-Type": "application/json", "User-Agent": "HoneypotTrafficGenerator/1.0"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=5) as response:
            res_body = json.loads(response.read().decode("utf-8"))
            return res_body
    except urllib.error.URLError as e:
        print(f"[ERROR] Failed to reach {endpoint}: {e}")
        return None

def send_burst(count=10, endpoint=ENDPOINT_SIMULATE):
    data = json.dumps({"count": count}).encode("utf-8")
    req = urllib.request.Request(
        endpoint,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=8) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.URLError as e:
        print(f"[ERROR] Failed to reach {endpoint}: {e}")
        return None

def reset_telemetry(endpoint=ENDPOINT_DEFAULT):
    req = urllib.request.Request(endpoint, method="DELETE")
    try:
        with urllib.request.urlopen(req, timeout=5) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.URLError as e:
        print(f"[ERROR] Failed to reset {endpoint}: {e}")
        return None

def main():
    parser = argparse.ArgumentParser(description="Honeypot Attack Traffic Generator CLI")
    parser.add_argument("--count", "-c", type=int, default=1, help="Number of attacks to send")
    parser.add_argument("--interval", "-i", type=float, default=1.0, help="Delay (seconds) between hits")
    parser.add_argument("--stream", "-s", action="store_true", help="Run indefinitely in streaming mode")
    parser.add_argument("--burst", "-b", type=int, help="Trigger a burst of N attacks at once")
    parser.add_argument("--reset", "-r", action="store_true", help="Reset telemetry baseline")
    parser.add_argument("--url", default=ENDPOINT_DEFAULT, help="Target telemetry endpoint URL")
    args = parser.parse_args()

    print("=" * 60)
    print(" 🛡️  GLOBAL HONEYPOT NETWORK - TRAFFIC GENERATOR")
    print(f" Target Endpoint: {args.url}")
    print("=" * 60)

    if args.reset:
        print("\n[INFO] Sending RESET signal to telemetry store...")
        res = reset_telemetry(args.url)
        if res:
            print("[SUCCESS] Telemetry reset to baseline state.")
        sys.exit(0)

    if args.burst:
        burst_url = args.url.rstrip("/")
        if not burst_url.endswith("/simulate"):
            burst_url = f"{burst_url}/simulate"
        print(f"\n[INFO] Triggering batch burst of {args.burst} attacks to {burst_url}...")
        res = send_burst(args.burst, endpoint=burst_url)
        if res:
            total = res.get("snapshot", {}).get("totalEvents", 0)
            hits = res.get("snapshot", {}).get("hitCount", 0)
            print(f"[SUCCESS] Ingested {res.get('attacksCount')} attacks! Total: {total:,} | Live Hits: {hits}")
        sys.exit(0)

    if args.stream:
        print("\n[INFO] Starting continuous traffic stream (Press Ctrl+C to stop)...")
        iteration = 0
        try:
            while True:
                iteration += 1
                res = send_attack(args.url)
                if res and "attack" in res:
                    atk = res["attack"]
                    snap = res.get("snapshot", {})
                    print(f"[{atk['time']}] #{iteration:03d} {atk['id']} | {atk['severity']:<8} | Node: {atk['targetNode']:<8} | IP: {atk['sourceIp']:<15} ({atk['countryCode']}) | {atk['cveOrType']} -> Hits: {snap.get('hitCount')}")
                time.sleep(args.interval)
        except KeyboardInterrupt:
            print("\n[INFO] Stream stopped by user.")
            sys.exit(0)

    # Standard finite count
    for i in range(args.count):
        res = send_attack(args.url)
        if res and "attack" in res:
            atk = res["attack"]
            snap = res.get("snapshot", {})
            print(f"[HIT {i+1}/{args.count}] ID: {atk['id']} | {atk['severity']} | Node: {atk['targetNode']} | IP: {atk['sourceIp']} ({atk['countryCode']}) | Pattern: {atk['cveOrType']} | Total Hits: {snap.get('hitCount')}")
        if i < args.count - 1:
            time.sleep(args.interval)

    print("\n[COMPLETED] All test hits dispatched successfully.")

if __name__ == "__main__":
    main()
