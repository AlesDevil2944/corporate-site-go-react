import React, { useState, useEffect, useCallback } from 'react';

const API_URL = '/api';
// This key is for demonstration. In a real app, the admin client would handle this securely.
const ADMIN_API_KEY = 'SUPER_SECRET_KEY';

// --- Helper Functions & Components ---

// A simple loading spinner component
const Spinner = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
);

// Form for adding or editing a testimonial
const TestimonialForm = ({ testimonial, onSave, onCancel }) => {
    const [formData, setFormData] = useState(
        testimonial || { clientName: '', company: '', quote: '' }
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4 mb-8">
            <h3 className="text-xl font-semibold text-gray-700">{testimonial ? 'Edit Testimonial' : 'Add New Testimonial'}</h3>
            <div>
                <label htmlFor="clientName" className="block text-sm font-medium text-gray-600">Client Name</label>
                <input
                    type="text"
                    name="clientName"
                    id="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
            <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-600">Company</label>
                <input
                    type="text"
                    name="company"
                    id="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
            <div>
                <label htmlFor="quote" className="block text-sm font-medium text-gray-600">Quote</label>
                <textarea
                    name="quote"
                    id="quote"
                    rows="4"
                    value={formData.quote}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                ></textarea>
            </div>
            <div className="flex justify-end space-x-3">
                <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition">
                    Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
                    Save Testimonial
                </button>
            </div>
        </form>
    );
};

// --- Main UI Sections ---

const Header = () => (
    <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-gray-900">Our Corporation</h1>
            <p className="text-gray-600 mt-1">Leading the industry with innovation and integrity.</p>
        </div>
    </header>
);

const Footer = () => (
    <footer className="bg-white border-t mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-gray-500">
            &copy; {new Date().getFullYear()} Our Corporation. All Rights Reserved.
        </div>
    </footer>
);

const TestimonialsSection = ({ testimonials, loading, error }) => (
    <section id="testimonials">
        <h2 className="text-3xl font-bold text-center mb-10">What Our Clients Say</h2>
        {loading && <Spinner />}
        {error && <p className="text-center text-red-500 bg-red-100 p-4 rounded-md">{error}</p>}
        {!loading && !error && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((t) => (
                    <div key={t.id} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <p className="text-gray-600 italic">"{t.quote}"</p>
                        <p className="mt-4 font-semibold text-right text-indigo-600">- {t.clientName}</p>
                        <p className="text-sm text-gray-500 text-right">{t.company}</p>
                    </div>
                ))}
            </div>
        )}
    </section>
);

const AdminToggle = ({ isAdmin, setIsAdmin }) => {
    const [password, setPassword] = useState('');
    const [showPrompt, setShowPrompt] = useState(false);
    const correctPassword = 'admin'; // Hardcoded for simplicity

    const handleToggle = () => {
        if (isAdmin) {
            setIsAdmin(false);
        } else {
            setShowPrompt(true);
        }
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        if (password === correctPassword) {
            setIsAdmin(true);
            setShowPrompt(false);
            setPassword('');
        } else {
            alert('Incorrect password.');
        }
    };

    return (
        <div className="my-12 text-center">
            <button onClick={handleToggle} className="px-6 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-800 transition">
                {isAdmin ? 'Exit Admin Mode' : 'Enter Admin Mode'}
            </button>
            {showPrompt && !isAdmin && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <form onSubmit={handlePasswordSubmit} className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-sm">
                        <h3 className="text-lg font-medium mb-4">Enter Admin Password</h3>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            autoFocus
                        />
                        <div className="flex justify-end mt-6 space-x-3">
                            <button type="button" onClick={() => setShowPrompt(false)} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition">
                                Cancel
                            </button>
                            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
                                Login
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};


// --- Admin Panel Logic ---

const AdminPanel = ({ testimonials, refreshTestimonials }) => {
    const [editingTestimonial, setEditingTestimonial] = useState(null);
    const [isAdding, setIsAdding] = useState(false);

    const handleSave = async (testimonialData) => {
        const url = testimonialData.id
            ? `${API_URL}/testimonials/${testimonialData.id}`
            : `${API_URL}/testimonials`;
        const method = testimonialData.id ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'X-API-Key': ADMIN_API_KEY,
                },
                body: JSON.stringify(testimonialData),
            });

            if (!response.ok) {
                throw new Error(`Failed to save testimonial. Status: ${response.status}`);
            }

            refreshTestimonials();
        } catch (error) {
            console.error('Save error:', error);
            alert('An error occurred while saving. Please check the console.');
        } finally {
            setEditingTestimonial(null);
            setIsAdding(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this testimonial?')) {
            try {
                const response = await fetch(`${API_URL}/testimonials/${id}`, {
                    method: 'DELETE',
                    headers: { 'X-API-Key': ADMIN_API_KEY },
                });
                if (!response.ok) {
                    throw new Error('Failed to delete testimonial.');
                }
                refreshTestimonials();
            } catch (error) {
                console.error('Delete error:', error);
                alert('An error occurred while deleting.');
            }
        }
    };

    const handleCancel = () => {
        setEditingTestimonial(null);
        setIsAdding(false);
    };

    return (
        <section id="admin-panel" className="bg-gray-100 p-8 rounded-lg shadow-inner">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Admin Panel</h2>
                {!isAdding && !editingTestimonial && (
                    <button onClick={() => setIsAdding(true)} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
                        Add New
                    </button>
                )}
            </div>

            {(isAdding || editingTestimonial) && (
                <TestimonialForm
                    testimonial={editingTestimonial}
                    onSave={handleSave}
                    onCancel={handleCancel}
                />
            )}

            <div className="space-y-4">
                {testimonials.map((t) => (
                    <div key={t.id} className="bg-white p-4 rounded-md shadow-sm flex justify-between items-center">
                        <div>
                            <p className="font-semibold">{t.clientName} <span className="text-gray-500 font-normal">- {t.company}</span></p>
                            <p className="text-sm text-gray-600 mt-1">"{t.quote.substring(0, 80)}..."</p>
                        </div>
                        <div className="flex space-x-3">
                            <button onClick={() => setEditingTestimonial(t)} className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">
                                Edit
                            </button>
                            <button onClick={() => handleDelete(t.id)} className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

// Main App Component
export default function App() {
    const [testimonials, setTestimonials] = useState([]);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTestimonials = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/testimonials`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setTestimonials(data || []);
        } catch (e) {
            setError('Failed to fetch testimonials. Please try again later.');
            console.error("Fetch error:", e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTestimonials();
    }, [fetchTestimonials]);

    return (
        <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
            <Header />
            <main className="container mx-auto px-4 py-12">
                <TestimonialsSection testimonials={testimonials} loading={loading} error={error} />
                <AdminToggle isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
                {isAdmin && <AdminPanel testimonials={testimonials} refreshTestimonials={fetchTestimonials} />}
            </main>
            <Footer />
        </div>
    );
}
