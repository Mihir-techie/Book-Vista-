from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for all domains so Node.js or Angular can call it easily

# Get absolute path to the directory this script is in
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load models safely
try:
    popular_df = pickle.load(open(os.path.join(BASE_DIR, 'popular.pkl'), 'rb'))
    pt = pickle.load(open(os.path.join(BASE_DIR, 'pt.pkl'), 'rb'))
    books = pickle.load(open(os.path.join(BASE_DIR, 'books.pkl'), 'rb'))
    similarity_scores = pickle.load(open(os.path.join(BASE_DIR, 'similarity_scores.pkl'), 'rb'))
    print("Models loaded successfully")
except Exception as e:
    print(f"Error loading models: {e}")

@app.route('/api/popular', methods=['GET'])
def get_popular():
    try:
        data = []
        for i in range(len(popular_df)):
            data.append({
                'title': popular_df['Book-Title'].values[i],
                'author': popular_df['Book-Author'].values[i],
                'image': str(popular_df['Image-URL-M'].values[i]).replace('http://', 'https://'),
                'votes': int(popular_df['num_ratings'].values[i]),
                'rating': float(popular_df['avg_rating'].values[i])
            })
        return jsonify({'success': True, 'data': data})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/search', methods=['GET'])
def search():
    try:
        query = request.args.get('q', '').lower()
        if not query:
            return jsonify({'success': False, 'message': 'Query is required'}), 400
        
        # Search the books dataframe for matches
        matched_books = books[books['Book-Title'].str.lower().str.contains(query, na=False)]
        matched_books = matched_books.drop_duplicates('Book-Title').head(30)
        
        data = []
        for _, row in matched_books.iterrows():
            data.append({
                'title': str(row['Book-Title']),
                'author': str(row['Book-Author']),
                'image': str(row['Image-URL-M']).replace('http://', 'https://'),
                'price': 15.99
            })
            
        return jsonify({'success': True, 'data': data})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/recommend', methods=['POST'])
def recommend():
    try:
        user_input = request.json.get('book_title')
        if not user_input:
            return jsonify({'success': False, 'message': 'Book title is required'}), 400

        # Check if book exists in our pivot table
        if user_input not in pt.index:
             return jsonify({'success': False, 'message': 'Book not found in recommendation database'}), 404

        index = np.where(pt.index == user_input)[0][0]
        similar_items = sorted(list(enumerate(similarity_scores[index])), key=lambda x: x[1], reverse=True)[1:6]

        data = []
        for i in similar_items:
            item = {}
            temp_df = books[books['Book-Title'] == pt.index[i[0]]]
            
            # Use iloc[0] to get the first match safely instead of extending lists
            item['title'] = str(temp_df.drop_duplicates('Book-Title')['Book-Title'].iloc[0])
            item['author'] = str(temp_df.drop_duplicates('Book-Title')['Book-Author'].iloc[0])
            item['image'] = str(temp_df.drop_duplicates('Book-Title')['Image-URL-M'].iloc[0]).replace('http://', 'https://')
            
            data.append(item)

        return jsonify({'success': True, 'data': data})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

if __name__ == '__main__':
    # Run on port 5001 to avoid conflicting with Express (5000)
    app.run(debug=True, port=5001)
