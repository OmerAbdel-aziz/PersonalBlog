import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Simple redirect to blog list which contains the search UI
export const SearchPage = () => {
    const navigate = useNavigate();
    useEffect(() => {
        navigate('/blog');
    }, [navigate]);
    return null;
}