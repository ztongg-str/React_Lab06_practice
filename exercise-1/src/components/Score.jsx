const Scores = ({ courseName, courseResults }) => {
    const scores = courseResults.map((r) => r.score);
    const avg = Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length);
    const min = Math.min(...scores);
    const max = Math.max(...scores);
    return (
    <div className="scores">
        <h1>{courseName}</h1>
        <table>
        <thead>
            <tr>
            <th>First name</th>
            <th>Last name</th>
            <th>Score</th>
            </tr>
        </thead>

        <tbody>
            {courseResults.map((item, i) => (
            <tr key={i}>
                <td>{item.firstName}</td>
                <td>{item.lastName}</td>
                <td
                className={`border border-gray-300 px-4 py-2 ${item.score < 50 ? "text-orange-500" : ""}`}
                >
                {item.score}
                </td>
            </tr>
            ))}
        </tbody>
        </table>


        {/* Statistics Panel */}
        <div className="flex gap-4 mt-3">
        <div className="flex-1 bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
            <p className="text-xs text-gray-500 uppercase">Average</p>
            <p className="text-xl font-bold text-blue-600">{avg}</p>
        </div>
        <div className="flex-1 bg-green-50 border border-green-200 rounded-lg p-3 text-center">
            <p className="text-xs text-gray-500 uppercase">Max</p>
            <p className="text-xl font-bold text-green-600">{max}</p>
        </div>
        <div className="flex-1 bg-orange-50 border border-orange-200 rounded-lg p-3 text-center">
            <p className="text-xs text-gray-500 uppercase">Min</p>
            <p className="text-xl font-bold text-orange-500">{min}</p>
        </div>
        </div>
    </div>
    );
    };

    export default Scores;
