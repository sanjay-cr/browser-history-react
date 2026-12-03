import './App.css'
import BrowserHistory from './components/BrowserHistory'


const historyList = [
{
id: 1,
timeAccessed: '07:45 AM',
logoUrl: 'https://assets.ccbp.in/frontend/react-js/diagonal-pink-star-img.png',
title: 'Google',
domainUrl: 'www.google.com',
},
{
id: 2,
timeAccessed: '08:00 AM',
logoUrl: 'https://assets.ccbp.in/frontend/react-js/diagonal-pink-star-img.png',
title: 'YouTube',
domainUrl: 'www.youtube.com',
},
{
id: 3,
timeAccessed: '08:15 AM',
logoUrl: 'https://assets.ccbp.in/frontend/react-js/diagonal-pink-star-img.png',
title: 'NxtWave',
domainUrl: 'www.ccbp.in',
},
{
id: 4,
timeAccessed: '09:00 AM',
logoUrl: 'https://assets.ccbp.in/frontend/react-js/diagonal-pink-star-img.png',
title: 'GitHub',
domainUrl: 'www.github.com',
},
{
id: 5,
timeAccessed: '09:30 AM',
logoUrl: 'https://assets.ccbp.in/frontend/react-js/diagonal-pink-star-img.png',
title: 'Netflix',
domainUrl: 'www.netflix.com',
},
]

const App = () => <BrowserHistory historyList={historyList} />

export default App