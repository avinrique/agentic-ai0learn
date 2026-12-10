import SourceIllustration from './SourceIllustration';

const sources = [
  ['book','Book','She poured a cup of tea.'],
  ['code','Code','print("Hello")'],
  ['web','Web page','Rain is expected today.']
] as const;
export default function Training({reveal}:{reveal:number}){
  return <article className="beat factory source-reveal">
    <h1>Where does training text come from?</h1>
    {reveal===0 && <div className="source-preview" aria-hidden="true"><SourceIllustration source="book"/><SourceIllustration source="code"/><SourceIllustration source="web"/></div>}
    {reveal>0 && <div className="source-gallery">{sources.slice(0,reveal).map(([asset,name,sample])=>
      <figure key={name}><SourceIllustration source={asset}/><figcaption><strong>{name}</strong><q>{sample}</q></figcaption></figure>
    )}</div>}
    {reveal===4 && <p className="source-bridge">Teams select and clean these examples. Follow the line from the book into the model.</p>}
  </article>;
}
