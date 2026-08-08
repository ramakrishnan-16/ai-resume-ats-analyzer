import { useState } from "react";

import {
    analyzeResume,
} from "../services/analysisService";

function useAnalysis() {

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState(null);

    const analyze = async (
        resume,
        jobDescription
    ) => {

        setLoading(true);
        setError(null);

        try {

            const result =
                await analyzeResume({
                    resume,
                    jobDescription,
                });

            return result;

        } catch (err) {

            console.error(
                "Resume analysis error:",
                err
            );

            const message =
                err?.response?.data?.detail ||
                err?.message ||
                "Unable to analyze the resume.";

            setError(message);

            return null;

        } finally {

            setLoading(false);

        }

    };

    return {
        analyze,
        loading,
        error,
    };
}

export default useAnalysis;