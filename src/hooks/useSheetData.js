import { useState, useEffect, useCallback } from 'react';

export function useSheetData() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSheet = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const API_URL = `https://docs.google.com/spreadsheets/d/18_lAbpAUtADD001h1m5EXl2xhcRMAQEZGf7H1L9c3MY/gviz/tq?tqx=out:json&sheet=Sheet1`;
      const response = await fetch(API_URL);
      const text = await response.text();
      
      // Strip JSONP wrapper
      const jsonString = text.replace(/^[^(]+\(/, '').replace(/\);?\s*$/, '');
      const json = JSON.parse(jsonString);
      const rows = json.table.rows;

      const data = rows.map(row => ({
        name: row.c[0]?.v || '',
        email: row.c[1]?.v || '',
        phone: row.c[2]?.v || '',
        date: row.c[3]?.v || '',
        time: row.c[4]?.v || '',
        service: row.c[5]?.v || '',
        createdAt: row.c[6]?.v || '',
        status: row.c[7]?.v || ''
      }));

      setBookings(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSheet();
  }, [fetchSheet]);

  return { bookings, loading, error, refetch: fetchSheet };
}