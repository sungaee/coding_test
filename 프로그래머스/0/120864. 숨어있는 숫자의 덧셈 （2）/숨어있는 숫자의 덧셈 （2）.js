function solution(my_string) {
   let num = my_string.match(/\d+/g) || []
   return num.reduce((acc, obj) => acc + Number(obj), 0)
}