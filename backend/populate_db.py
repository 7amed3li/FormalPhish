import requests
import time

BASE_URL = "http://localhost:8000/api/v1"

samples = [
    "Hesabınız askıya alınmıştır. Hemen http://malicious.com/login yapınız",
    "Merhaba, nasılsın? Yarın görüşürüz.",
    "URGENT: Verify your account now at http://secure-bank.com.phishing.xyz",
    "Toplantı saat 14:00'te.",
    "Tebrikler! Ödül kazandınız. Tıklayın: http://prize.com"
]

def wait_for_server():
    print("Waiting for server to start...")
    url = "http://localhost:8000/health"
    print(f"Checking health at: {url}")
    for i in range(30):
        try:
            response = requests.get(url)
            print(f"Attempt {i+1}: Status {response.status_code}")
            if response.status_code == 200:
                print("Server is ready!")
                return True
        except requests.exceptions.ConnectionError:
            print(f"Attempt {i+1}: Connection refused")
            time.sleep(1)
    print("Server failed to start in time.")
    return False

def populate():
    if not wait_for_server():
        return

    print("Sending sample requests to populate database...")
    for text in samples:
        try:
            response = requests.post(f"{BASE_URL}/analyze", json={"text": text})
            if response.status_code == 200:
                data = response.json()
                print(f"Analyzed: '{text[:30]}...' -> {data['level']} (Score: {data['score']})")
            else:
                print(f"Failed: {response.status_code} - {response.text}")
        except Exception as e:
            print(f"Error: {e}")
            return

    print("\nDone! Database populated.")

if __name__ == "__main__":
    populate()
