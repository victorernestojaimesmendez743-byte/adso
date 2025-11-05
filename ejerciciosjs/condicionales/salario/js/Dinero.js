function netsalary(daysWork,dayValue){
    let salary=daysWork*dayValue;
    let health=salary*0.12;
    let pension=salary*0.16;
    let arl=salary*0.052;
    let deductibles=health+pension+arl;
    let netsalary=salary-deductibles;

    return {salary,health,pension,arl,deductibles,netsalary}
}
let result=netsalary(50000,30)

console.log("salary: " + result.salary);
console.log("health: " + result.health);
console.log("pension: " + result.pension);
console.log("arl: " + result.arl);
console.log("deductibles: " + result.deductibles);
console.log("total salary: " + result.netsalary);