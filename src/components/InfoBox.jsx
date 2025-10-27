
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
// cold icon
import AcUnitIcon from '@mui/icons-material/AcUnit';
//sun icon
import WbSunnyIcon from '@mui/icons-material/WbSunny';
//cold icon
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import { API_URLS } from '../api/urls';
export default function InfoBox({info}) 
{    
    
    
    const cold_url= API_URLS.cold_url
    const rain_url= API_URLS.rain_url
    const hot_url= API_URLS.hot_url
    
    return (
        <div>
        <h2 style={{marginTop:"-1rem"}}>Weather Information: <br />{info.city.charAt(0).toUpperCase() + info.city.slice(1).toLowerCase()}</h2>
            <Card sx={{ maxWidth:400 ,maxHeight:400}}>
                <CardMedia
                    sx={{ height:140 }}
                    image={info.humidity>80?rain_url:info.temp<25?cold_url:hot_url}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                     {info.city }
                     &nbsp; {info.humidity>80?<ThunderstormIcon/>:info.temp<25?<AcUnitIcon/>:<WbSunnyIcon/>}
                    </Typography>
                    <Typography variant="body2" color="text.primary" component={"span"}>
                        <div style={{
                            display:"flex",alignItems:"center",
                            justifyContent:"space-between",gap:"1rem",fontWeight:"bolder"
                        }}>
                        <p>Temperature:{info.temp}&deg;C</p>
                        <p>Humidity:{info.humidity}%</p>
                        </div>
                        
                        <div style={{
                            display:"flex",alignItems:"center",
                            justifyContent:"space-between",gap:"1rem",fontWeight:"bolder"
                        }}>
                        <p>Maximum Temp:{info.temp_max}&deg;C</p>
                        <p>Minimum Temp:{info.temp_min}&deg;C</p>
                        </div>
                        
                        <p style={{fontWeight:"bolder"}}>Weather:{info.weather}</p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
    )
}


