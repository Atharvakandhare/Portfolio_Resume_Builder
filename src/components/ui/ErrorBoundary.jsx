import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ error, errorInfo });
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-red-50 p-10 font-mono text-red-900 overflow-auto">
                    <h1 className="text-3xl font-bold mb-4">Something went wrong.</h1>
                    <p className="mb-4 text-xl">The application crashed with the following error:</p>
                    <div className="bg-white p-6 rounded shadow border border-red-200 whitespace-pre-wrap">
                        {this.state.error && this.state.error.toString()}
                        <br />
                        {this.state.errorInfo && this.state.errorInfo.componentStack}
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-8 px-6 py-3 bg-red-600 text-white rounded hover:bg-red-700 font-sans font-bold"
                    >
                        Reload Application
                    </button>
                    <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm font-sans">
                        <strong>Tip:</strong> If this persists, the developer should check the console and the recently added theme components.
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
