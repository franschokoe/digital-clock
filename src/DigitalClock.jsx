import React , {useState , useEffect} from "react"
import './DigitalClock.css'


function DigitalClock(){
    const [time ,setTime] = useState(new Date())
    const [Daytime , setDaytime] = useState(new Date())

    useEffect(()=>{
        const intervalId = setInterval(()=>{
            setTime(new Date())
        },1000)

        return () =>{
            clearInterval(intervalId)
        }
        }, []);

    function formatTime(){
        let hours = time.getHours()
        const min = time.getMinutes()
        const sec = time.getSeconds()

        // hours = hours % 12 || 12

        return `${padZero(hours)}:${padZero(min)}:${padZero(sec)}`;
    }

    function timeDay(){
        const days = Daytime.getDay()
        const weekDays = ['Sunday' , 'Monday' , 'Tuesday' , 'Wednesday' , 'Thursday' , 'Friday' , 'Saturday']
        // setDaytime(()=>{})

        if (days == weekDays.indexOf('Sunday')){
            return `${weekDays.at(0)}`
        }
        else if (days == weekDays.indexOf('Monday')){

            return `${weekDays.at(1)}`
        }
        else if (days == weekDays.indexOf('Tuesday')){

            return `${weekDays.at(2)}`
        }
        else if (days == weekDays.indexOf('Wednesday')){

            return `${weekDays.at(3)}`
        }
        else if (days == weekDays.indexOf('Thursday')){

            return `${weekDays.at(4)}`
        }
        else if (days == weekDays.indexOf('Friday')){

            return `${weekDays.at(5)}`
        }
        else if (days == weekDays.indexOf('Saturday')){

            return `${weekDays.at(6)}`   
        }

        // return `${days}`
    }

    function padZero(number){

        return (number < 10 ? "0" : "") + number
    }



    return(
        <div className="container">
            <div className="clock-container">
                <div className="clock">
                    <span>{formatTime()}</span>
                    
                </div>
                <div>
                    <span className="day">{timeDay()}</span>
                </div>
            </div>
        </div>
    )
}
export default DigitalClock