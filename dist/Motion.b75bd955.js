const ball = document.querySelector('.ball');
popmotion.animate({
    from: '0px',
    to: "300px",
    repeat: Infinity,
    repeatType: 'mirror',
    type: 'spring',
    onUpdate (update) {
        ball.style.top = update;
    }
});

//# sourceMappingURL=Motion.b75bd955.js.map
