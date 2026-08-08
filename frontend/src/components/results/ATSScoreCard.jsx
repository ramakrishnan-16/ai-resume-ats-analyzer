function ATSScoreCard({ analysis }) {

    const score = analysis?.ats_score || 0;

    let color = "danger";

    if (score >= 80) {
        color = "success";
    } else if (score >= 60) {
        color = "warning";
    }

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-body text-center">

                <h4 className="mb-3">
                    Overall ATS Score
                </h4>

                <h1 className={`display-2 text-${color}`}>
                    {score}%
                </h1>

                <p className="mt-3 text-muted">
                    {analysis.summary}
                </p>

            </div>

        </div>

    );

}

export default ATSScoreCard;