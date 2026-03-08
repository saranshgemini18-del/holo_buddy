from flask import Flask, request, jsonify
from flask_cors import CORS
import smtplib
import csv
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

app = Flask(__name__)
CORS(app) # Frontend se connectivity ke liye

# --- 🛠️ CONFIG (Apni Details Daalo) ---
SENDER_EMAIL = "consumer.holobuddy@gmail.com"
APP_PASSWORD = "gtim lwfp xovp sfae" # Google App Password (16 chars)

def send_welcome_email(user_email):
    msg = MIMEMultipart()
    msg['From'] = SENDER_EMAIL
    msg['To'] = user_email
    msg['Subject'] = "Swagat hai bhai! HoloBuddy Waitlist Update 🔥"
    
    body = f"Yo!\n\nHoloBuddy ki waitlist mein entry mil gayi hai. Training abhi 90% pe hai, jaldi hi milte hain real chat pe!\n\n- Tera HoloBuddy 🤖"
    msg.attach(MIMEText(body, 'plain'))

    with smtplib.SMTP('smtp.gmail.com', 587) as server:
        server.starttls()
        server.login(SENDER_EMAIL, APP_PASSWORD)
        server.send_message(msg)

@app.route('/api/join-waitlist', methods=['POST'])
def join_waitlist():
    data = request.json
    email = data.get('email')
    
    if not email:
        return jsonify({"error": "Email missing"}), 400

    try:
        # 1. Email bhejo
        send_welcome_email(email)
        
        # 2. Excel (CSV) mein save karo
        file_exists = os.path.isfile('waitlist.csv')
        with open('waitlist.csv', mode='a', newline='') as f:
            writer = csv.writer(f)
            if not file_exists:
                writer.writerow(['Email'])
            writer.writerow([email])
            
        return jsonify({"message": "Balle Balle! Entry ho gayi."}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)