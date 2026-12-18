const STATUSES=['Applied','OA','Interview','Offer','Rejected','Withdrawn'];
function validateApplication(body={}){
  const errors=[];
  const data={
    company:String(body.company||'').trim(),
    role:String(body.role||'').trim(),
    location:String(body.location||'').trim(),
    status:body.status||'Applied',
    appliedDate:body.appliedDate||new Date().toISOString().slice(0,10),
    ctc:body.ctc===undefined||body.ctc==='' ? null : Number(body.ctc),
    notes:String(body.notes||'').trim(),
    link:String(body.link||'').trim(),
  };
  if(!data.company) errors.push('Company is required');
  if(!data.role) errors.push('Role is required');
  if(!STATUSES.includes(data.status)) errors.push('Invalid status');
  if(data.ctc!==null && (Number.isNaN(data.ctc)||data.ctc<0)) errors.push('CTC must be a non-negative number');
  if(data.appliedDate && Number.isNaN(Date.parse(data.appliedDate))) errors.push('Invalid appliedDate');
  if(data.link && !/^https?:\/\//i.test(data.link)) errors.push('Link must start with http:// or https://');
  return {errors,data};
}
function computeStats(apps){
  const byStatus={}; STATUSES.forEach(s=>byStatus[s]=0);
  apps.forEach(a=>{ if(byStatus[a.status]!==undefined) byStatus[a.status]++; });
  const offers=byStatus.Offer||0;
  return {total:apps.length,byStatus,offers,interviews:byStatus.Interview||0,
    successRate:apps.length?Math.round((offers/apps.length)*100):0};
}
module.exports={STATUSES,validateApplication,computeStats};
