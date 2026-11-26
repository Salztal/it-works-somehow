import {environment} from './v11-environment.ts';
import {language} from './v11-language.ts';
import {screen} from './v11-screen.ts';
import {lifecycle} from './v11-lifecycle.ts';
import {reading} from './v11-reading.ts';
import {assessments} from './assessments.ts';
export const webformsLessons=[...environment,...language,...screen,...lifecycle,...reading].map((l,i)=>({...l,...assessments(i+1)}));
