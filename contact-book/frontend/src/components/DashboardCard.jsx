function DashboardCard({ title, value, icon, color }) {
    return (
        <div className="col-xl-4 col-md-6 mb-4">

            <div
                className={`card shadow-sm border-0 h-100 dashboard-card`}
                style={{
                    borderLeft: `6px solid var(--bs-${color})`,
                    borderRadius: "15px",
                    transition: "0.3s",
                }}
            >

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center">

                        <div>

                            <p
                                className="text-muted mb-2 text-uppercase"
                                style={{
                                    fontSize: "13px",
                                    letterSpacing: "1px",
                                }}
                            >
                                {title}
                            </p>

                            <h1
                                className="fw-bold mb-0"
                                style={{
                                    fontSize: "2.5rem",
                                }}
                            >
                                {value}
                            </h1>

                        </div>

                        <div
                            className={`bg-${color} bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center`}
                            style={{
                                width: "70px",
                                height: "70px",
                            }}
                        >
                            <i
                                className={`bi ${icon} text-${color}`}
                                style={{
                                    fontSize: "2rem",
                                }}
                            ></i>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default DashboardCard;