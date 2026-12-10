import Link from 'next/link';
import { workshopTopics } from '@/data/workshop-topics';
import './workshop-home.css';

export default function HomePage({searchParams}: {searchParams: {topic?: string}}) {
  const topic = workshopTopics.find(item => item.id === searchParams.topic) ?? workshopTopics[0];
  return <main className="workshop-home">
    <header><h1>Workshop Visualiser</h1></header>
    <nav aria-label="Workshop topics">{workshopTopics.map(item =>
      <Link key={item.id} href={item.id === 'foundations' ? '/' : '/?topic=' + item.id} aria-current={item.id === topic.id ? 'page' : undefined}>{item.name}</Link>
    )}</nav>
    <div className="workshop-outline">
      <section className="workshop-intro"><h2>{topic.name}</h2><p>{topic.description}</p><img src={'/foundations/'+topic.art+'.webp'} alt="" /></section>
      <ol aria-label={topic.name + ' lessons'}>{topic.lessons.map((lesson,i) =>
        <li key={lesson.href}><Link href={lesson.href}><span className="lesson-number">{String(i+1).padStart(2,'0')}</span>
          <span>{lesson.name}{lesson.status && <small>{lesson.status}</small>}</span><span aria-hidden="true">↗</span></Link></li>
      )}</ol>
    </div>
  </main>;
}
