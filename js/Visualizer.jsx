
const { useRef, useEffect } = React;
// Imports removed for global scope

window.Visualizer = function Visualizer() {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!AudioEngine.masterBus) return;

        const analyser = new Tone.Analyser("waveform", 256);
        AudioEngine.masterBus.connect(analyser);

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationId;

        // Set initial size
        const setSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight / 2;
        };
        setSize();
        window.addEventListener('resize', setSize);

        const render = () => {
            if (!canvasRef.current) return;

            const values = analyser.getValue();
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw Waveform
            ctx.beginPath();
            ctx.lineJoin = "round";
            ctx.lineWidth = 3; // slightly thinner for cleaner look

            // Create Gradient
            const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
            gradient.addColorStop(0, '#3b82f6');
            gradient.addColorStop(0.5, '#a855f7');
            gradient.addColorStop(1, '#ec4899');
            ctx.strokeStyle = gradient;

            const sliceWidth = canvas.width * 1.0 / values.length;
            let x = 0;

            for (let i = 0; i < values.length; i++) {
                const v = values[i] * 1.2; // Gain up for visibility
                const y = (0.5 + v / 2) * canvas.height;

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);

                x += sliceWidth;
            }

            ctx.stroke();

            // Mirror reflection effect (simplified)
            ctx.save();
            ctx.scale(1, -1);
            ctx.translate(0, -canvas.height);
            ctx.globalAlpha = 0.15;
            ctx.stroke();
            ctx.restore();

            animationId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', setSize);
            analyser.dispose();
        };


    }, []);

    return <canvas ref={canvasRef} className="w-full h-full" />;
}
