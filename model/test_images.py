import pickle
books = pickle.load(open('books.pkl', 'rb'))
print(books.head(2)[['Book-Title', 'Image-URL-M', 'Image-URL-L']])
