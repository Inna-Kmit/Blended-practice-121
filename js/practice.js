/** save in local storage */

// const LS_KEY = "Array of names";
// const names = ["Alice", "Kate", "Emma"];
// localStorage.setItem(LS_KEY, JSON.stringify(names));


/**  get from local storage*/
// const value = localStorage.getItem(LS_KEY);
// console.log(JSON.parse(value));



/** delete from local stoage*/
// localStorage.removeItem(LS_KEY);
// localStorage.clear();

/** in local storage we can save function, will return a string! */
// function add(a, b) {
//     return a + b;
// }
// localStorage.setItem("foo", add);
// const add1 = localStorage.getItem("foo");
// console.log(add1);


/**  method window.setTimout(callback, deley, args) */
// console.log("step 1")

// setTimeout(() => {

// console.log("step 2")
// }, 2000)
// console.log("step 3")


/** clearTimeout(timeoutId) */

// const logger = () => {
//     console.log("logger");
// };
// const timerId = setTimeout(logger, 1000);
// clearTimeout(timerId);
 
/** callback and setTimeout */

// setTimeout(({ name, time }) => {
//     console.log('hello ${name} ${time}')
// }, 20000, { name: "Alice", time: "2s" });

/** setInterval(callback, deley,args) */

// setInterval((time) => {
//     console.log(time);
// }, 2000, "2s")

/** clearInterval(intervalId) */
// const logger = (name) => {
//     console.log(`hello ${Alice}`);
// }
// const timeId = setInterval(logger, 2000, "Alice");
// setTimeout(() => {
//     clearInterval(timeId):
// }, 5000);
 
/** task */
// const NOTIFICATION_DELAY = 3000;
// const notificaton = document.querySelector(".js-alert");

// notificaton.addEventListener("click", onNotificationClick);
// let timerId = null;

// showNotification();

// function onNotificationClick(){
//     hideNotification();
//     clearTimeout(timerId);
// }


// function showNotification() {
//     notificaton.classList.add("is-visible");

//    timerId =  setTimeout(() => {
//         console.log("timer");
//        hideNotification();

//     }, NOTIFICATION_DELAY);

// }

// function hideNotification() {
//      notificaton.classList.remove("is-visable");
    
// }


/** date, unix time, methods, time diference, date.now */

// const currentTime = new Date();
// console.dir(currentTime);
// console.dir(currentTime.getMonth());
// console.dir(currentTime.getTime());
// console.dir(currentTime.getDay());
// console.dir(currentTime.getFullYear());

// const start = Date.now();
// setTimeout(() => {
//     const current = Date.now();
//     console.log(current - start)
// },1000)
