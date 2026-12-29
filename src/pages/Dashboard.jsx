
import { useEffect, useState } from 'react';
import api from '../services/api';

function Dashboard() {

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        async function fetchBackendMessage() {

            try {
                const response = await api.get('/test');

                setMessage(response.data.message);

            } catch (error) {
                console.error(error);
                setError('Unable to connect to backend.');

            } finally {
                setLoading(false);
            }
        }

        fetchBackendMessage();

    }, []);

    return (
        <div>

            <h2 className="mb-2">Dashboard</h2>

            <p className="text-muted">
                Here's an overview of your finances.
            </p>

            <div className="card border-0 shadow-sm mt-4">
                <div className="card-body">

                    <h5>Backend Connection</h5>

                    {loading && (
                        <p>Connecting to backend...</p>
                    )}

                    {!loading && error && (
                        <p className="text-danger">{error}</p>
                    )}

                    {!loading && !error && (
                        <p className="text-success">
                            {message}
                        </p>
                    )}

                </div>
            </div>

        </div>
    );
}

export default Dashboard;
