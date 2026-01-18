import React from 'react';

const ProfileHeader = () => {
    return (
        <div className="profile-header">
            <div className="profile-top">
                <div className="profile-pic-container">
                    <img src="/profile.jpg" alt="Profile" className="profile-pic" />
                </div>
                <div className="profile-stats">
                    <div className="stat-item">
                        <span className="stat-value">33</span>
                        <span className="stat-label">posts</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">13</span>
                        <span className="stat-label">anos</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">∞</span>
                        <span className="stat-label">amor</span>
                    </div>
                </div>
            </div>

            <div className="profile-bio">
                <h2 className="username">Casal Perfeito ❤️</h2>
                <p>
                    💍 Desde 02/11/2013<br />
                    ✝️ Servindo a Deus juntos<br />
                    💑 4.745 dias de muita história<br />
                    👇 Nossa jornada registrada abaixo
                </p>
                <a href="#" className="link">www.nossahistoria.com</a>
            </div>

            <div className="stories-bar">
                <div className="story">
                    <div className="story-ring"><div className="story-circle">💑</div></div>
                    <span>Nós</span>
                </div>
                <div className="story">
                    <div className="story-ring"><div className="story-circle">✝️</div></div>
                    <span>Fé</span>
                </div>
                <div className="story">
                    <div className="story-ring"><div className="story-circle">✈️</div></div>
                    <span>Viagens</span>
                </div>
                <div className="story">
                    <div className="story-ring"><div className="story-circle">💍</div></div>
                    <span>Casamento</span>
                </div>
            </div>

            <div className="feed-tabs">
                <div className="tab active">
                    <svg aria-label="Posts" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24"><rect fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="18" x="3" y="3"></rect><line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="9.015" x2="9.015" y1="3" y2="21"></line><line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="14.985" x2="14.985" y1="3" y2="21"></line><line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="21" x2="3" y1="9.015" y2="9.015"></line><line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="21" x2="3" y1="14.985" y2="14.985"></line></svg>
                </div>
                <div className="tab">
                    <svg aria-label="Reels" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24"><line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="2.049" x2="21.95" y1="7.002" y2="7.002"></line><line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="13.504" x2="16.362" y1="2.001" y2="7.002"></line><line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="7.207" x2="10.002" y1="2.11" y2="7.002"></line><path d="M2 12.001v3.449c0 2.849.698 4.006 1.606 4.945.94.908 2.098 1.607 4.946 1.607h6.896c2.848 0 4.006-.699 4.946-1.607.908-.939 1.606-2.096 1.606-4.945V8.552c0-2.848-.698-4.006-1.606-4.945C19.454 2.699 18.296 2 15.448 2H8.552c-2.848 0-4.006.699-4.946 1.607C2.698 4.546 2 5.704 2 8.552Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M9.763 17.664a.908.908 0 0 1-.454-.787V11.63a.909.909 0 0 1 1.364-.788l4.545 2.624a.909.909 0 0 1 0 1.575l-4.545 2.624a.91.91 0 0 1-.91 0Z" fillRule="evenodd"></path></svg>
                </div>
                <div className="tab">
                    <svg aria-label="Tagged" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24"><path d="M10.201 3.797 12.196 3.8a10.002 10.002 0 1 1-2.126-.065.998.998 0 0 1 .131.062Zm-1.879.79.467.433c2.097 1.95 2.502 3.12 2.22 4.602-.294 1.545-2.006 3.65-4.104 3.65-2.19 0-3.321-1.468-3.414-2.85-.096-1.455.975-2.801 2.548-3.864 1.258-.849 1.207-1.492 2.283-1.97Zm6.002 2.393c0 2.23-2.618 3.018-4.324 1.94-.373-.237-.733-.526-1.074-.866-.86-1.026-1.28-2.3-1.28-3.155a3.42 3.42 0 0 1 .53-1.897L13.1 3.257a3.493 3.493 0 0 1 1.225 3.682Z" fillRule="evenodd"></path></svg>
                </div>
            </div>
        </div>
    );
};

export default ProfileHeader;
