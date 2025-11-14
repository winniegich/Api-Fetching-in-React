import { useState } from 'react'
import axios from 'axios';

interface University {
    name: string;
    web_pages: string[];
    country: string;
}

function Layout() {
    const [country, setCountry] = useState("");
    const [universityList, setUniversityList] = useState<University[]>([]);
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("");

        async function handleSearch() {
            if (!country){
                setError("Please enter a country name")
                return;
            }

            try {
                setLoading(true)
                setError("")
                setUniversityList([])

            const response = await axios.get(`http://universities.hipolabs.com/search?country=${country}` )
            const results: University[] = response.data;

            if(results.length === 0) {
                setError(`No universities found in ${country}`);
            }else {
                setUniversityList(results)
            }
            setLoading(false);
        }catch {
            setError("Something went wrong, try again")
            setLoading(false)
        }
           
        }

    return (
        <>
            <h1 className="heading">University Finder</h1>
                <div className="search-container">
                    <input type="text" placeholder="enter a country name e.g.,Kenya" value={country}
                    onChange={(e) => setCountry(e.target.value)}/>
                    <button id="btn" onClick={handleSearch} disabled={loading}>
                        {loading ? "Loading..." : "Find Universities"}</button>
                </div>

        {error && <p className="error-message">{error}</p>}

        <div className="university-list">
             {universityList.map((uni) => (
                <div key={uni.name} className='university-item' >
                    <h3>
                        <a href={uni.web_pages[0]} target="_blank" rel="noopener noreferrer" >
                            {uni.name}
                        </a>
                        </h3>
                </div>
             ))}
        </div>

        </>
    )
}


export default Layout