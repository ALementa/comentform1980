CREATE TABLE post ( 
    id SERIAL PRIMARY KEY, 
    title TEXT NOT NULL, 
    content TEXT NOT NULL, 
    created_at TIMESTAMP DEFAULT NOW() 
    ); 
    
    CREATE TABLE comment ( 
        id SERIAL PRIMARY KEY, 
        content TEXT NOT NULL, 
        post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE, 
        created_at TIMESTAMP DEFAULT NOW() 
        );