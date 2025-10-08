CREATE TABLE testimonials (
    id SERIAL PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    quote TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO testimonials (client_name, company, quote) VALUES
('Jane Doe', 'Innovate Inc.', 'Working with this team was a transformative experience. Their dedication and expertise are second to none.'),
('John Smith', 'Solutions Co.', 'They delivered results that exceeded our expectations. Highly professional and incredibly efficient.'),
('Emily White', 'Creative LLC', 'A truly collaborative partner. They understood our vision and brought it to life beautifully.');
