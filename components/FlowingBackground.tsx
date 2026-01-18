'use client';

export default function FlowingBackground() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            {/* Layer 1 */}
            <div
                className="absolute inset-0 bg-morph-1"
                style={{
                    backgroundImage: 'url(/flow-bg-1.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }}
            />

            {/* Layer 2 */}
            <div
                className="absolute inset-0 bg-morph-2"
                style={{
                    backgroundImage: 'url(/flow-bg-2.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }}
            />

            {/* Layer 3 */}
            <div
                className="absolute inset-0 bg-morph-3"
                style={{
                    backgroundImage: 'url(/flow-bg-3.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }}
            />
        </div>
    );
}
