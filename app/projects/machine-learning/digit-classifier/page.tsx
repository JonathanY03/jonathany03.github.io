"use client";

import { useMemo, useState, useEffect } from "react";
import Canvas from "@/components/mnist/Canvas";
import View from "@/components/mnist/View";
import {preprocessImage} from "@/lib/mnist/preprocessing";

import * as tf from "@tensorflow/tfjs";

const Page = () => {
    const [inputImage, setInputImage] = useState<ImageData | null>(null);
    const [probs, setProbs] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

    const model = tf.loadLayersModel("/mnist_model/model.json");

    const processedImage = useMemo(() => {
        if (!inputImage) return null;
        return preprocessImage(inputImage);
    }, [inputImage]);

    useEffect(() => {
        if (!processedImage) return;

        let cancelled = false;
        console.log("Processed Image Data:", processedImage.imageData);

        const predict = async () => {
            const modelInstance = await model;
            const inputTensor = tf.browser.fromPixels(processedImage.imageData, 1).expandDims(0).toFloat().div(tf.scalar(255));
            const prediction = modelInstance.predict(inputTensor, { batchSize: 1 }) as tf.Tensor;
            if (!cancelled) {
                setProbs((prediction.arraySync() as number[][])[0]);
            }
        };

        predict();

        return () => {
            cancelled = true;
        };
    }, [processedImage]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="w-[80%] p-8">
                <h1 className="text-3xl mb-4 text-center">MNIST Digit Classifier</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <span>
                        <h2 className="text-2xl mb-2">Drawing Canvas</h2>
                        <Canvas
                            onChange={setInputImage}
                            onClear={() => {
                                setInputImage(null);
                                setProbs([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
                            }}
                        />
                    </span>
                    <span>
                        <h2 className="text-2xl mb-2">Preprocessed Image</h2>
                        <View imageData={processedImage?.imageData ?? null} />
                    </span>
                </div>
                <div className="mt-8">
                    <ul className="grid grid-cols-10" aria-label="Digit probability bar graph">
                        {probs.map((prob, index) => (
                            <li key={index} className="flex min-w-0 flex-col items-center gap-1">
                                <span className="max-w-full text-[10px] tabular-nums sm:text-xs">
                                    {(prob * 100).toFixed(1)}%
                                </span>
                                <div
                                    className="flex h-32 w-full items-end overflow-hidden bg-gray-200"
                                    role="progressbar"
                                    aria-label={`Digit ${index}`}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-valuenow={prob * 100}
                                >
                                    <div
                                        className="w-full bg-gray-500"
                                        style={{ height: `${prob * 100}%` }}
                                    />
                                </div>
                                <strong>{index}</strong>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="mt-8 text-center">
                    <p>Model trained on Google Colab using Python and TensorFlow:</p>
                    <a href="https://colab.research.google.com/drive/1a5oKAvyhFTnUnR6NYuE9yKJ_paAtwkfc?usp=sharing" target="blank" className="hover:underline">https://colab.research.google.com/drive/1a5oKAvyhFTnUnR6NYuE9yKJ_paAtwkfc?usp=sharing</a>
                </div>
            </div>
        </div>
    );
};

export default Page;
