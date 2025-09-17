#!/usr/bin/env python3
"""
Simple HTTP server for Book Swipe App with user data saving functionality
"""

import http.server
import socketserver
import json
import os
from urllib.parse import urlparse, parse_qs
import datetime

class BookSwipeHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/save-user-data':
            self.save_user_data()
        else:
            self.send_error(404, "Not Found")
    
    def save_user_data(self):
        try:
            # Read the request body
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            user_data = json.loads(post_data.decode('utf-8'))
            
            # Ensure user_data directory exists
            os.makedirs('user_data', exist_ok=True)
            
            # Create filename from username (sanitize for filesystem)
            username = user_data.get('userName', 'unknown')
            safe_username = "".join(c for c in username if c.isalnum() or c in (' ', '-', '_')).rstrip()
            safe_username = safe_username.replace(' ', '_')
            
            filename = f"user_data/{safe_username}.json"
            
            # Add save timestamp
            user_data['savedAt'] = datetime.datetime.now().isoformat()
            
            # Save to file
            with open(filename, 'w', encoding='utf-8') as f:
                json.dump(user_data, f, indent=2, ensure_ascii=False)
            
            # Send success response
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
            self.end_headers()
            
            response = {"status": "success", "message": f"Data saved to {filename}"}
            self.wfile.write(json.dumps(response).encode('utf-8'))
            
            print(f"✅ User data saved: {filename}")
            
        except Exception as e:
            print(f"❌ Error saving user data: {e}")
            self.send_error(500, f"Error saving data: {str(e)}")
    
    def do_OPTIONS(self):
        # Handle CORS preflight requests
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
    
    def end_headers(self):
        # Add CORS headers to all responses
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

def run_server(port=8000):
    """Start the HTTP server"""
    handler = BookSwipeHandler
    
    with socketserver.TCPServer(("", port), handler) as httpd:
        print(f"🚀 Book Swipe App Server running on:")
        print(f"   Local:   http://localhost:{port}")
        print(f"   Network: http://192.168.0.120:{port}")
        print(f"📁 User data will be saved to: user_data/")
        print(f"🛑 Press Ctrl+C to stop the server")
        print("-" * 50)
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped by user")
            httpd.shutdown()

if __name__ == "__main__":
    run_server()
