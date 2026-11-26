// Explicit content correspondence; never used to copy completion or answers.
const ids=(...numbers:number[])=>numbers.map(n=>`wf11-${String(n).padStart(2,'0')}`);
export const legacyMap:Record<string,string[]>={
 wf01:ids(12,13,14,15,16,17,18,24),wf02:ids(19,20,21,22,23,24),
 wf03:ids(1,2,3,4,5,6,7,8,9,10,11,25),wf04:ids(25,26,30),
 wf05:ids(27,28,29,40),wf06:ids(30,31,32,33,34),wf07:ids(38,39),
 wf08:ids(40,42),wf09:ids(41),wf10:ids(43,44,45,46),wf11:ids(35,36,37),
 wf12:ids(47,48),wf13:ids(49,50),wf14:ids(51,52),wf15:ids(53,54),
 'wf-m1':['wf11-m1'], 'wf-m2':['wf11-m2'], 'wf-m3':['wf11-m3'],
 'wf-m4':['wf11-m4'], 'wf-m5':['wf11-m5'],
};
