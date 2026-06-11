import React ,{ useState , useEffect} from 'react'

function CricketScore() {
    const [runs,setRuns] = useState(0);
    const [wickets,setWickets] = useState(0); 
    const [overs,setOvers] = useState(0);
    const[matchStatus,setMatchStatus] = useState("Live");
    useEffect(()=>{
        const intervalId = setInterval(()=>{
            setRuns(prevRuns => prevRuns + Math.floor(Math.random() * 7)); 
            if(Math.random() > 0.8){
                setWickets((prevWickets) => prevWickets + 1);
            }
            setOvers((prevOvers) => {
                const newOvers = +(prevOvers + 0.1).toFixed(1);

        // stop match at 20 overs
        if (newOvers >= 20) {
          clearInterval(intervalId);
          setMatchStatus("Match Ended");
          return 20;
        }

        return newOvers;
      });
    }, 2000);
    }
    );
   

  return (
    <div>
        <h1>Cricket Score Update</h1>
        <h2>Status: {matchStatus}</h2>
        <div>
            <h3>IND vs AUS - T20</h3>
            <p><strong>Runs:</strong> {runs}</p>
            <p><strong>Wickets:</strong> {wickets}</p>
            <p><strong>Overs:</strong> {overs}</p>
        </div>


    </div>
  )
}

export default CricketScore