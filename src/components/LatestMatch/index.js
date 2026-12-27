import './index.css'

const LatestMatch = props => {
  const {latestMatchData} = props
  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchData

  return (
    <div className="latest-match-container">
      <div className="latest-match-left">
        <p className="latest-competing-team">{competingTeam}</p>
        <p className="latest-date">{date}</p>
        <p className="latest-venue">{venue}</p>
        <p className="latest-result">{result}</p>
      </div>
      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="latest-competing-logo"
      />
      <div className="latest-match-right">
        <p className="latest-label">First Innings</p>
        <p className="latest-value">{firstInnings}</p>
        <p className="latest-label">Second Innings</p>
        <p className="latest-value">{secondInnings}</p>
        <p className="latest-label">Man Of The Match</p>
        <p className="latest-value">{manOfTheMatch}</p>
        <p className="latest-label">Umpires</p>
        <p className="latest-value">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
