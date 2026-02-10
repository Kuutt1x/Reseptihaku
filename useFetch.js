import { useEffect, useState } from "react";

export default function useFetch(url) {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const handleFetch = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Error in fetch: " + response.statusText);
                }

                const data = await response.json();

                setRecipes(data.meals ?? []);
            } catch (err) {
                setError(err.toString());
                setRecipes([]);
            } finally {
                setLoading(false);
            }
        };

        if (url) {
            handleFetch();
        }
    }, [url]);

    return { recipes, loading, error };
}
