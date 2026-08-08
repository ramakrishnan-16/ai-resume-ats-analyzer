function MissingKeywords({ keywords }) {

    if (!keywords || keywords.length === 0) {
        return (

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <h4>Missing Keywords</h4>

                    <p className="text-success mb-0">
                        No missing keywords found.
                    </p>

                </div>

            </div>

        );
    }

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-body">

                <h4>Missing Keywords</h4>

                <ul className="mb-0">

                    {keywords.map((keyword, index) => (

                        <li key={index}>
                            {keyword}
                        </li>

                    ))}

                </ul>

            </div>

        </div>

    );

}

export default MissingKeywords;