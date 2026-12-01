// Static data: statuses, resource definitions, tracks, verses, deadlines
const ST=["Not Started","In Progress","Completed"];
const SC={"Not Started":"--muted","In Progress":"--gold",Completed:"--ca"};
const RES={
 spiritual:{label:"Spiritual goals",one:"spiritual goal",f:[["title","Goal","text"],["status","Status","select",ST],["notes","Notes","textarea"]]},
 career:{label:"Career goals",one:"career goal",f:[["title","Goal","text"],["status","Status","select",ST],["notes","Notes","textarea"]]},
 selfreliance:{label:"Self-reliance",one:"self-reliance plan",f:[["title","Plan","select",["Personal finances","Starting or growing a business","Finding a better job","Education for better work"]],["progress","Progress (%)","number"],["notes","Notes","textarea"]]},
 bishop:{label:"Bishop meetings",one:"bishop meeting",f:[["date","Date","date"],["notes","Notes","textarea"]]},
 dating:{label:"Dating & FSY",one:"learning report",f:[["title","Experience","text"],["date","Date","date"],["notes","What I learned","textarea"]]},
 calling:{label:"Calling",one:"calling",f:[["title","Calling","text"],["progress","Progress in magnifying it (%)","number"],["notes","Notes","textarea"]]},
 workout:{label:"Workouts",one:"workout",f:[["date","Date","date"],["title","Type of exercise","text"],["minutes","Minutes","number"]]}
};
const TRACKS=[{k:"sp",name:"Spiritual",areas:["spiritual","bishop","calling","dating"]},{k:"ca",name:"Career",areas:["career","selfreliance","workout"]}];
const VERSES=[["Trust in the Lord with all thine heart; and lean not unto thine own understanding.","Proverbs 3:5"],["Be strong and of a good courage; be not afraid, neither be thou dismayed.","Joshua 1:9"],["Counsel with the Lord in all thy doings, and he will direct thee for good.","Alma 37:37"],["Fear thou not; for I am with thee.","Isaiah 41:10"],["Look unto me in every thought; doubt not, fear not.","D&C 6:36"],["I can do all things through Christ which strengtheneth me.","Philippians 4:13"]];
const EMAIL_KEY="pmp-email";
const PW=[["Block 6","2026-10-19","2026-10-26"],["Block 1","2026-12-28","2027-01-04"],["Block 2","2027-02-22","2027-03-01"]];
