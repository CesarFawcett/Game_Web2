export class NeuralNetwork {
    constructor(inputNodes, hiddenNodes, outputNodes) {
        this.inputNodes = inputNodes;
        this.hiddenNodes = hiddenNodes;
        this.outputNodes = outputNodes;

        // Weights and Biases
        this.weights_ih = new Array(this.hiddenNodes).fill(0).map(() => 
            new Array(this.inputNodes).fill(0).map(() => Math.random() * 2 - 1)
        );
        this.weights_ho = new Array(this.outputNodes).fill(0).map(() => 
            new Array(this.hiddenNodes).fill(0).map(() => Math.random() * 2 - 1)
        );

        this.bias_h = new Array(this.hiddenNodes).fill(0).map(() => Math.random() * 2 - 1);
        this.bias_o = new Array(this.outputNodes).fill(0).map(() => Math.random() * 2 - 1);

        this.activations = {
            input: new Array(this.inputNodes).fill(0),
            hidden: new Array(this.hiddenNodes).fill(0),
            output: new Array(this.outputNodes).fill(0)
        };
    }

    sigmoid(x) {
        return 1 / (1 + Math.exp(-x));
    }

    predict(inputs) {
        this.activations.input = inputs;

        // Hidden Layer
        for (let i = 0; i < this.hiddenNodes; i++) {
            let sum = 0;
            for (let j = 0; j < this.inputNodes; j++) {
                sum += inputs[j] * this.weights_ih[i][j];
            }
            sum += this.bias_h[i];
            this.activations.hidden[i] = this.sigmoid(sum);
        }

        // Output Layer
        for (let i = 0; i < this.outputNodes; i++) {
            let sum = 0;
            for (let j = 0; j < this.hiddenNodes; j++) {
                sum += this.activations.hidden[j] * this.weights_ho[i][j];
            }
            sum += this.bias_o[i];
            this.activations.output[i] = this.sigmoid(sum);
        }

        return this.activations.output;
    }

    // Clone the network for crossover/mutation
    clone() {
        let cloned = new NeuralNetwork(this.inputNodes, this.hiddenNodes, this.outputNodes);
        cloned.weights_ih = this.weights_ih.map(row => [...row]);
        cloned.weights_ho = this.weights_ho.map(row => [...row]);
        cloned.bias_h = [...this.bias_h];
        cloned.bias_o = [...this.bias_o];
        return cloned;
    }

    mutate(rate) {
        const mutateVal = (val) => {
            if (Math.random() < rate) {
                return val + (Math.random() * 2 - 1) * 0.1; // Gaussian-like mutation
            }
            return val;
        };

        this.weights_ih = this.weights_ih.map(row => row.map(mutateVal));
        this.weights_ho = this.weights_ho.map(row => row.map(mutateVal));
        this.bias_h = this.bias_h.map(mutateVal);
        this.bias_o = this.bias_o.map(mutateVal);
    }

    serialize() {
        return {
            inputNodes: this.inputNodes,
            hiddenNodes: this.hiddenNodes,
            outputNodes: this.outputNodes,
            weights_ih: this.weights_ih,
            weights_ho: this.weights_ho,
            bias_h: this.bias_h,
            bias_o: this.bias_o
        };
    }

    static deserialize(data) {
        const nn = new NeuralNetwork(data.inputNodes, data.hiddenNodes, data.outputNodes);
        nn.weights_ih = data.weights_ih;
        nn.weights_ho = data.weights_ho;
        nn.bias_h = data.bias_h;
        nn.bias_o = data.bias_o;
        return nn;
    }
}
