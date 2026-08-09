var comments = ["Great post!", "SPAM", "Nice work", "SPAM", "Thanks"];

console.log(comments)

for (var i = 0; i < comments.length; i++) {
    if (comments[i] === 'SPAM'){
        continue;
    }
    console.log(comments[i])
}
