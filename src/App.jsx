
import { Card } from "./COMPONENT/card";


function App(){
 const jobOpenings = [
  {
    brandLogo: "https://up.yimg.com/ib/th/id/OIP.D6P-BO32wCApcPIIjt6p5wHaHa?pid=Api&rs=1&c=1&qlt=95&w=92&h=92",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Developer",
    pay: "₹2,000/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.VhknVB80Wi7s22YHKKfsvwHaHa?pid=Api&P=0&h=180",
    name: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Developer",
    pay: "₹1,200/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.BHsDLmb5Z-pq2W2DwOaZCAHaGF?pid=Api&P=0&h=180",
    name: "Amazon",
    datePosted: "10 weeks ago",
    post: "Cloud Support Associate",
    tag1: "Part Time",
    tag2: "Junior Developer",
    pay: "₹800/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.nGRlCfpKVM8YGWZESyUVzgHaHa?pid=Api&P=0&h=180",
    name: "Infosys",
    datePosted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Developer",
    pay: "₹1,000/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.iz0l2PLYQDTZgy32ELt1UAHaEa?pid=Api&P=0&h=180",
    name: "TCS",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Developer",
    pay: "₹1,800/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.IK2ARuws61sKctFesLjYoQHaDE?pid=Api&P=0&h=180",
    name: "Accenture",
    datePosted: "4 weeks ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Developer",
    pay: "₹700/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.H5ju4g9eoE0G9Vt-5gsUHQHaEK?pid=Api&P=0&h=180",
    name: "Wipro",
    datePosted: "6 days ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Developer",
    pay: "₹2,200/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.fPDWn41Xszlvdt5XY7f8qQHaFj?pid=Api&P=0&h=180",
    name: "Zoho",
    datePosted: "8 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Developer",
    pay: "₹1,100/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.TFVjveCP2k8SdEiDPhhaewHaEK?pid=Api&P=0&h=180",
    name: "IBM",
    datePosted: "5 weeks ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Developer",
    pay: "₹2,500/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.ZSpfBKb5hTJeNsuystgTlQHaD3?pid=Api&P=0&h=180",
    name: "Deloitte",
    datePosted: "9 days ago",
    post: "Data Analyst",
    tag1: "Part Time",
    tag2: "Junior Developer",
    pay: "₹900/hour",
    location: "Mumbai, India"
  }
];


  return(
    <div className="parent">
      {jobOpenings.map(function(elem ,idx){
        return <div key={idx}>
          <Card name={elem.name} post={elem.post} datePosted={elem.datePosted} logo={elem.brandLogo} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
        </div>
      })}
    </div>
  )
}
export default App;