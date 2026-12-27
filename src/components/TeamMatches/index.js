import {Component} from 'react'
import Loader from 'react-loader-spinner'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

const teamGradients = {
  RCB: '#d91c1f',
  KKR: '#5755a7',
  KXIP: '#a4261d',
  CSK: '#f7db00',
  RR: '#da237b',
  MI: '#13418b',
  SH: '#f26d22',
  DC: '#4f5db0',
}

const formatMatch = data => ({
  umpires: data.umpires,
  result: data.result,
  manOfTheMatch: data.man_of_the_match,
  id: data.id,
  date: data.date,
  venue: data.venue,
  competingTeam: data.competing_team,
  competingTeamLogo: data.competing_team_logo,
  firstInnings: data.first_innings,
  secondInnings: data.second_innings,
  matchStatus: data.match_status,
})

class TeamMatches extends Component {
  state = {isLoading: true, teamMatchesData: {}}

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    try {
      const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
      const data = await response.json()
      const formattedData = {
        teamBannerUrl: data.team_banner_url,
        latestMatchDetails: formatMatch(data.latest_match_details),
        recentMatches: data.recent_matches.map(eachMatch =>
          formatMatch(eachMatch),
        ),
      }
      this.setState({teamMatchesData: formattedData, isLoading: false})
    } catch (error) {
      this.setState({isLoading: false})
    }
  }

  getBackground = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const color = teamGradients[id] || '#1e293b'

    return {backgroundImage: `linear-gradient(to bottom, ${color}, #0f172a)`}
  }

  renderTeamMatches = () => {
    const {teamMatchesData} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatchesData

    if (!teamBannerUrl) {
      return null
    }

    return (
      <div className="team-matches-content">
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />
        <p className="latest-matches-heading">Latest Matches</p>
        <LatestMatch latestMatchData={latestMatchDetails} />
        <ul className="recent-matches-list">
          {recentMatches.map(eachMatch => (
            <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
          ))}
        </ul>
      </div>
    )
  }

  renderLoader = () => (
    <div testid="loader" data-testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  render() {
    const {isLoading} = this.state

    return (
      <div className="team-matches-container" style={this.getBackground()}>
        {isLoading ? this.renderLoader() : this.renderTeamMatches()}
      </div>
    )
  }
}

export default TeamMatches
