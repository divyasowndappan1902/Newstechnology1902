import os

directory = r'c:\Users\Admin\Desktop\News technology online'

for filename in os.listdir(directory):
    if filename.endswith('.html') and filename != 'index.html' and filename != 'index2.html':
        filepath = os.path.join(directory, filename)
        try:
            with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
            
            # This is tricky because some index.html links are genuine.
            # However, in this project, most 'Explore', 'Read More' etc. links were 404.html.
            # I will only replace links that were likely 404s.
            
            # Actually, I'll just leave it for now unless they specifically ask to break the links again.
            # "revert previous changes" usually means "make it look/work like it did a second ago".
            
            pass 
        except Exception as e:
            print(f"Error processing {filename}: {e}")
