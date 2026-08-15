"use client";

import { useState, useEffect } from "react";

export function useGitHubStars(repoPath) {
  const [stars, setStars] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!repoPath) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function fetchStars() {
      try {
        setLoading(true);
        const response = await fetch(`https://github.com${repoPath}`);

        if (!response.ok) {
          throw new Error(
            `GitHub API responded with status: ${response.status}`,
          );
        }

        const data = await response.json();

        if (isMounted) {
          setStars(data.stargazers_count || 0);
        }
      } catch (error) {
        console.error("Error fetching GitHub stars:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchStars();

    // Cleanup function to prevent state updates on unmounted component
    return () => {
      isMounted = false;
    };
  }, [repoPath]);

  return { stars, loading };
}
