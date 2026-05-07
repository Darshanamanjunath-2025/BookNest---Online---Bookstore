-- Seed books data
INSERT INTO books (title, author, price, description, category, cover_url, stock) VALUES
('Clean Code', 'Robert C. Martin', 3199.00, 'A handbook of agile software craftsmanship. This book is packed with hands-on programming exercises that guide you through the process of writing great code.', 'Programming', 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=500&q=80', 15),
('The Pragmatic Programmer', 'David Thomas & Andrew Hunt', 3999.00, 'Your journey to mastery. A unique guide to programming that cuts through the mediocrity to help you become a better programmer.', 'Programming', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&q=80', 12),
('Design Patterns', 'Gang of Four', 4399.00, 'Elements of reusable object-oriented software. A groundbreaking book that introduced 23 foundational design patterns.', 'Software Design', 'https://images.unsplash.com/photo-1503387762-592dea58ef23?w=500&q=80', 8),
('Spring in Action', 'Craig Walls', 3599.00, 'The ultimate guide to Spring Framework. Learn to build Spring applications with this hands-on, example-rich guide.', 'Java', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80', 20),
('Effective Java', 'Joshua Bloch', 4799.00, 'Best practices for the Java platform. A treasure trove of tips, tricks, and best practices for Java developers.', 'Java', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80', 10),
('JavaScript: The Good Parts', 'Douglas Crockford', 2399.00, 'Unearthing the excellence in JavaScript. A look at the elegant subset of JavaScript that makes it truly powerful.', 'JavaScript', 'https://images.unsplash.com/photo-1627398246654-e87dc335dea7?w=500&q=80', 18),
('You Don''t Know JS', 'Kyle Simpson', 2799.00, 'A deep dive series into the JavaScript language. An indispensable resource for any serious JavaScript developer.', 'JavaScript', 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=500&q=80', 25),
('Introduction to Algorithms', 'CLRS', 6399.00, 'The definitive guide to algorithms. Covers a broad range of algorithms in depth, yet makes their design and analysis accessible to all levels.', 'Computer Science', 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80', 6),
('Head First Design Patterns', 'Eric Freeman', 3999.00, 'A brain-friendly guide to design patterns using visual-rich format that makes complex concepts easy to grasp.', 'Software Design', 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&q=80', 14),
('Database Design for Mere Mortals', 'Michael J. Hernandez', 3599.00, 'A hands-on guide to relational database design and management for beginners and intermediate users.', 'Database', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&q=80', 9),
('RESTful Web APIs', 'Leonard Richardson', 3199.00, 'Services for a changing world. A comprehensive guide to designing and building web APIs following REST principles.', 'Web Development', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80', 11),
('The Mythical Man-Month', 'Frederick P. Brooks Jr.', 2799.00, 'Essays on software engineering. Classic wisdom on software project management that remains relevant decades later.', 'Software Engineering', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80', 7),
('Alice in Wonderland', 'Lewis Carroll', 799.00, 'A young girl falls through a rabbit hole into a fantasy world.', 'Story Books', 'https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg', 30),
('Grimm''s Fairy Tales', 'Brothers Grimm', 999.00, 'A collection of classic fairy tales including Cinderella, Snow White, and more.', 'Story Books', 'https://covers.openlibrary.org/b/isbn/9781607103134-L.jpg', 25),
('The Iliad', 'Homer', 1299.00, 'An ancient Greek epic poem set during the Trojan War.', 'Mythology', 'https://covers.openlibrary.org/b/isbn/9780140445923-L.jpg', 15),
('Norse Mythology', 'Neil Gaiman', 1499.00, 'A brilliant retelling of the great Norse myths.', 'Mythology', 'https://covers.openlibrary.org/b/isbn/9780393609097-L.jpg', 20),
('The Blue Umbrella', 'Ruskin Bond', 299.00, 'A short, beautiful story about a young girl and her magical blue umbrella in the hills of Garhwal.', 'Story Books', 'https://covers.openlibrary.org/b/isbn/9788171673407-L.jpg', 35),
('The Room on the Roof', 'Ruskin Bond', 399.00, 'Rusty, an orphaned Anglo-Indian boy, runs away to experience the magic of India.', 'Story Books', 'https://covers.openlibrary.org/b/isbn/9780143333388-L.jpg', 20),
('A Flight of Pigeons', 'Ruskin Bond', 450.00, 'Set during the 1857 rebellion, this novella follows a family caught in the crossfire.', 'Story Books', 'https://covers.openlibrary.org/b/isbn/9780143450351-L.jpg', 15),
('The Night Train at Deoli', 'Ruskin Bond', 499.00, 'A charming collection of short stories capturing the simple, beautiful life in the Himalayan foothills.', 'Story Books', 'https://covers.openlibrary.org/b/isbn/9780140116151-L.jpg', 25),
('Harry Potter', 'J.K. Rowling', 899.00, 'The boy who lived. A magical journey into the world of wizards and spells.', 'Story Books', 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&q=80', 50),
('The Alchemist', 'Paulo Coelho', 599.00, 'A beautiful fable about following your dreams and listening to your heart.', 'Story Books', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&q=80', 40),
('Sapiens', 'Yuval Noah Harari', 799.00, 'A brief history of humankind. Explore the evolution of our species and the impact we have on the world.', 'Computer Science', 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&q=80', 30),
('Atomic Habits', 'James Clear', 699.00, 'An easy and proven way to build good habits and break bad ones.', 'Software Engineering', 'https://images.unsplash.com/photo-1544716278-e513176f20b5?w=500&q=80', 35);

-- Seed reviews data
INSERT INTO reviews (book_id, reviewer_name, rating, comment) VALUES
(1, 'Alice', 5, 'Must read for any developer! Changed the way I write code.'),
(1, 'Bob', 4, 'Great book, but examples are a bit Java-centric.'),
(2, 'Charlie', 5, 'A timeless classic. I re-read this every few years.'),
(6, 'Dave', 4, 'Helped me understand the confusing parts of JS.');
