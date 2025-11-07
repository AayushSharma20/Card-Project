import { Bookmark } from 'lucide-react'

export function Card(props) {
    return (
        <div className="parent">
            <div className="card">
                <div className="top">

                    {/* <img src="https://up.yimg.com/ib/th/id/OIP.BHsDLmb5Z-pq2W2DwOaZCAHaGF?pid=Api&rs=1&c=1&qlt=95&w=148&h=121" alt="No Image" /> */}
                    <img src= {props.logo} alt="" />
                    <button>Save <Bookmark  size={16}/></button>


                </div>
                <div className="center">
                    <h3>{props.name}<span>{props.dateposted}</span></h3>
                    <h2>{props.post}</h2>
                    <div className='time'>
                        <h4>{props.tag1}</h4>
                        <h4>{props.tag2}</h4>
                    </div>
                </div>
                <div className="bottom">
                    <div>
                        <h3>{props.pay}</h3>
                        <p>{props.loaction}</p>
                    </div>
                    <button>Apply Now</button>
                </div>
            </div>
        </div>
    )
}

