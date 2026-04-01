export class Visualizer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    draw(brain) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const margin = 50;
        const width = this.canvas.width - 2 * margin;
        const height = this.canvas.height - 2 * margin;

        const layers = [brain.inputNodes, brain.hiddenNodes, brain.outputNodes];
        const layerX = [margin, margin + width / 2, margin + width];

        // Draw connections
        this.drawConnections(brain.weights_ih, layers[0], layers[1], layerX[0], layerX[1], margin, height);
        this.drawConnections(brain.weights_ho, layers[1], layers[2], layerX[1], layerX[2], margin, height);

        // Draw nodes
        this.drawNodes(brain.activations.input, layerX[0], margin, height, ['Dist', 'Width', 'Height', 'Speed', 'Y']);
        this.drawNodes(brain.activations.hidden, layerX[1], margin, height);
        this.drawNodes(brain.activations.output, layerX[2], margin, height, ['Jump', 'Duck', 'Stay']);
    }

    drawConnections(weights, nodes1, nodes2, x1, x2, margin, height) {
        for (let i = 0; i < nodes1; i++) {
            for (let j = 0; j < nodes2; j++) {
                const y1 = margin + (i + 0.5) * (height / nodes1);
                const y2 = margin + (j + 0.5) * (height / nodes2);
                
                const weight = weights[j][i];
                const alpha = Math.abs(weight);
                this.ctx.strokeStyle = weight > 0 ? `rgba(0, 243, 255, ${alpha})` : `rgba(255, 75, 43, ${alpha})`;
                this.ctx.lineWidth = alpha * 2;
                
                this.ctx.beginPath();
                this.ctx.moveTo(x1, y1);
                this.ctx.lineTo(x2, y2);
                this.ctx.stroke();
            }
        }
    }

    drawNodes(activations, x, margin, height, labels = []) {
        const n = activations.length;
        for (let i = 0; i < n; i++) {
            const y = margin + (i + 0.5) * (height / n);
            const val = activations[i];
            
            // Outer glow
            this.ctx.shadowBlur = 10 * val;
            this.ctx.shadowColor = '#00f3ff';
            
            this.ctx.fillStyle = `rgba(0, 243, 255, ${0.3 + 0.7 * val})`;
            this.ctx.beginPath();
            this.ctx.arc(x, y, 10, 0, Math.PI * 2);
            this.ctx.fill();
            
            this.ctx.shadowBlur = 0;

            if (labels[i]) {
                this.ctx.fillStyle = '#fff';
                this.ctx.font = '10px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText(labels[i], x, y - 15);
            }
        }
    }
}
