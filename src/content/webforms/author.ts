import type {Lesson,Section,Question} from './types.ts';
export const id=(n:number)=>`wf11-${String(n).padStart(2,'0')}`;
export function lesson(n:number,unit:number,title:string,goal:string,sources:string[],sections:Section[],extra:Partial<Lesson>={}):Lesson{
 return {id:id(n),number:`N${String(n).padStart(2,'0')}`,unit,title,description:goal,goals:[goal],sections,sources,quiz:[],related:[],prerequisites:n>1?[id(n-1)]:[],terms:[],level:unit<2?'入門':unit<5?'基礎':unit<8?'応用':'発展',load:unit<2?'低':unit<8?'中':'高',...extra};
}
export const section=(title:string,paragraphs:string[],extra:Partial<Section>={}):Section=>({title,paragraphs,...extra});
// Each assessment is authored for an uncovered learning goal; existing questions
// are assigned separately by explicit source/question coordinates in assessments.ts.
export const question=(question:string,choices:[string,string,string,string],correct:number,explanations:[string,string,string,string]):Question=>({question,choices,correct,explanations});
