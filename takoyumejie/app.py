from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__, static_folder='.', static_url_path='')

# ================= KONFIGURASI =================
# Token Fonnte (Tetap butuh token biar bisa kirim background)
# Login di https://fonnte.com -> Scan -> Copy Token
TOKEN_WA = "GANTI_TOKEN_FONNTE_DISINI" 

NOMOR_TUJUAN = ["08978137392", "085283820517"]
# ===============================================

# --- RUTE HALAMAN WEBSITE ---
@app.route('/')
def home(): return render_template('index.html')

@app.route('/index.html')
def r_index(): return render_template('index.html')

@app.route('/kasir.html')
def r_kasir(): return render_template('kasir.html')

@app.route('/belanja.html')
def r_belanja(): return render_template('belanja.html')

@app.route('/data dagangan.html')
def r_dagang(): return render_template('data dagangan.html') # Perbaiki nama file spasi di browser nanti pakai %20

# Buat handle nama file yang ada spasinya agak tricky di Flask, 
# saran ganti nama file 'data dagangan.html' jadi 'laporan.html' biar gampang.
# Tapi ini gua akalin biar tetep jalan:
@app.route('/<path:filename>')
def serve_html(filename):
    return render_template(filename)

# --- API BUAT KIRIM WA (DIPANGGIL DARI JS) ---
@app.route('/kirim_wa', methods=['POST'])
def kirim_wa():
    data = request.json
    pesan = data.get('pesan')
    
    if "GANTI" in TOKEN_WA:
        return jsonify({"status": "error", "msg": "Token belum diisi di Python!"})

    headers = {'Authorization': TOKEN_WA}
    
    sukses_count = 0
    
    # Loop kirim ke 2 nomor
    for nomor in NOMOR_TUJUAN:
        payload = {
            'target': nomor,
            'message': pesan,
        }
        try:
            req = requests.post("https://api.fonnte.com/send", headers=headers, data=payload)
            print(f"Kirim ke {nomor}: {req.text}")
            if req.status_code == 200:
                sukses_count += 1
        except Exception as e:
            print(f"Error: {e}")

    return jsonify({"status": "success", "msg": f"Terkirim ke {sukses_count} nomor"})

if __name__ == '__main__':
    print("Sistem Kasir Jalan! Buka browser: http://127.0.0.1:5000")
    app.run(debug=True, port=5000)