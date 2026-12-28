import {profile} from './profile'
import Artwork from './Artwork'
import {SiPython,SiC,SiCplusplus,SiFastapi,SiMysql,SiMongodb,SiApachecassandra,SiApachespark,SiApachekafka,SiDatabricks,SiPandas,SiNumpy,SiDocker,SiLinux,SiGit,SiReact,SiGithub} from 'react-icons/si'
import {FaLinkedin} from 'react-icons/fa'
import {FiArrowUpRight,FiDatabase,FiFileText,FiServer,FiVideo} from 'react-icons/fi'

const stack=[
  ['Python',SiPython,'#3776ab'],['C',SiC,'#426b99'],['C++',SiCplusplus,'#00599c'],
  ['FastAPI',SiFastapi,'#009688'],['React',SiReact,'#15abc9'],['MySQL',SiMysql,'#00618a'],
  ['MongoDB',SiMongodb,'#399942'],['Cassandra',SiApachecassandra,'#3889b6'],
  ['PySpark',SiApachespark,'#e56019'],['Kafka',SiApachekafka,'#151515'],
  ['Databricks',SiDatabricks,'#ff3621'],['Pandas',SiPandas,'#150458'],
  ['NumPy',SiNumpy,'#4777aa'],['Docker',SiDocker,'#0984d5'],
  ['Linux',SiLinux,'#111'],['Git',SiGit,'#ed5031'],
]
const icons=[FiDatabase,FiFileText,FiServer,FiVideo]

export default function Home(){
  const {name,role,projects,email,github,linkedin,resume}=profile
  return <>
    <header id="home"><a className="brand" href="#home" aria-label="Uddipta Deka home"><span>//</span> UD</a></header>
    <main>
      <div className="hero">
        <a href={github} className="portrait"><img src="/avatar.jpg" width="60" height="60" alt="Uddipta’s GitHub profile"/></a>
        <Artwork name={name} email={email} resume={resume} role={role}/>
      </div>

      <section id="stack">
        <h2>Tech stack</h2>
        <p>Tools I use for data engineering, backend work and experiments.</p>
        <ul className="chips">{stack.map(([label,Icon,color])=>
          <li key={label}><Icon color={color} aria-hidden/>{label}</li>
        )}</ul>
      </section>

      <section id="work">
        <h2>Projects</h2>
        <p>A few things I’ve built and contributed to.</p>
        <div className="projects">{projects.map(({title,description,repo},i)=>{
          const Icon=icons[i]
          return <a className="project" key={repo} href={github+'/'+repo}>
            <h3><Icon aria-hidden/>{title}<FiArrowUpRight aria-hidden/></h3>
            <p>{description}</p>
          </a>
        })}</div>
      </section>

      <section id="about">
        <h2>About me</h2>
        <p>At STMicroelectronics, I build reports that show who has access to each system. I stream permission changes through Kafka and process them in Databricks on Azure.</p>
        <p>Previously, I worked on a student information system at NIELIT Guwahati and automated meeting scheduling at Indian Oil’s Guwahati Refinery.</p>
        <p>I earned my B.Tech at CIT Kokrajhar in 2024. I expect to finish my M.Tech in Computer Science and Engineering at NIT Delhi in 2027.</p>
      </section>

      <section id="contact">
        <h2>Get in touch</h2>
        <p>Write to me at <a className="underline" href={'mailto:'+email}>{email}</a>.</p>
        <nav className="chips">
          <a href={github}><SiGithub aria-hidden/>GitHub</a>
          <a href={linkedin}><FaLinkedin color="#0a66c2" aria-hidden/>LinkedIn</a>
        </nav>
      </section>
    </main>
    <footer><span>© {new Date().getFullYear()} {name}</span><a href="#home">Back to top ↑</a></footer>
  </>
}
