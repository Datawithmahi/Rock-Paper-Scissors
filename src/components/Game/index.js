import {useState} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'
import WeaponImages from '../WeaponImages'
import GameResultView from '../GameResultView'
import {
  GameContainer,
  ScoreBoard,
  Weapons,
  Name,
  Score,
  ScoreHead,
  ScoreHead2,
  WeaponImage,
  RuleButton,
  PopDisplay,
  RuleImage,
  Trigger,
  CloseButton,
} from './styledComponents'

const Game = props => {
  const [currentScore, setScore] = useState(0)
  const [weapons, setDisplay] = useState({user: '', opponent: ''})
  const [game, setGame] = useState('')
  const [playAgain, setAgain] = useState(false)
  const {choicesList} = props

  const onGame = (weaponItem, image) => {
    const choice = choicesList[Math.floor(Math.random() * 3)]

    let resultText = ''

    if (weaponItem === choice.id) {
      resultText = 'IT IS DRAW'
    } else if (
      (weaponItem === 'ROCK' && choice.id === 'SCISSORS') ||
      (weaponItem === 'PAPER' && choice.id === 'ROCK') ||
      (weaponItem === 'SCISSORS' && choice.id === 'PAPER')
    ) {
      resultText = 'YOU WON'
      setScore(prev => prev + 1)
    } else {
      resultText = 'YOU LOSE'
      setScore(prev => prev - 1)
    }

    setDisplay({user: image, opponent: choice.imageUrl})
    setGame(resultText)
    setAgain(true) // ✅ show result screen
  }

  const onAgain = () => {
    setAgain(prevState => !prevState)
  }

  return (
    <GameContainer>
      <ScoreBoard>
        <Weapons>
          <Name>
            ROCK <br />
            PAPER <br />
            SCISSORS
          </Name>
        </Weapons>
        <Score>
          <ScoreHead fontfamily="Bree Serif">Score</ScoreHead>
          <ScoreHead2 fontfamily="Roboto">{currentScore}</ScoreHead2>
        </Score>
      </ScoreBoard>
      {playAgain ? (
        <WeaponImage wrap="wrap">
          <GameResultView weapons={weapons} onAgain={onAgain} game={game} />
        </WeaponImage>
      ) : (
        <WeaponImage wrap="wrap">
          {choicesList.map(eachChoice => (
            <WeaponImages
              key={eachChoice.id}
              weapons={eachChoice}
              onGame={onGame}
            />
          ))}
        </WeaponImage>
      )}
      <Trigger>
        <Popup modal trigger={<RuleButton>RULES</RuleButton>}>
          {close => (
            <PopDisplay>
              <RuleImage
                src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                alt="rules"
              />
              <CloseButton
                type="button"
                data-testid="closeButton"
                onClick={() => close()}
              >
                <RiCloseLine />
              </CloseButton>
            </PopDisplay>
          )}
        </Popup>
      </Trigger>
    </GameContainer>
  )
}

export default Game
