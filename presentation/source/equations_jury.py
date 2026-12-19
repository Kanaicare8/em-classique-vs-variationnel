# Équations de la présentation au jury, rendues en PNG (mathtext de matplotlib, police Computer Modern).
# Chaque formule reprend la forme écrite dans memoire/body.tex (numéros de la version de 100 pages, D-28).
# Usage : python equations_jury.py   ->  visuels_jury/eq_<nom>.png
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

matplotlib.rcParams["mathtext.fontset"] = "cm"
ICI = os.path.dirname(os.path.abspath(__file__))
SORTIE = os.path.join(ICI, "visuels_jury")
os.makedirs(SORTIE, exist_ok=True)
FONCE = "#0B1F3A"

E = r"\mathbb{E}"
EQ = {
    # --- Partie I : mélange gaussien et vraisemblance
    "gmm": r"p(x\mid\theta)=\sum_{k=1}^{K}\pi_k\,\mathcal{N}(x\mid\mu_k,\Sigma_k),\qquad \pi_k\geq 0,\ \sum_{k}\pi_k=1",
    "gen": r"z_i\sim\mathrm{Cat}(\pi_1,\ldots,\pi_K),\qquad x_i\mid(z_i=k)\ \sim\ \mathcal{N}(\mu_k,\Sigma_k)",
    "normale": r"\mathcal{N}(x\mid\mu,\Sigma)=(2\pi)^{-D/2}\,|\Sigma|^{-1/2}\exp\left[-\frac{1}{2}(x-\mu)^{T}\Sigma^{-1}(x-\mu)\right]",
    "lc": r"\ell_c(\theta)=\log p(X,Z\mid\theta)=\sum_{i}\log p(x_i,z_i\mid\theta)",
    "l": r"\ell(\theta)=\log p(X\mid\theta)=\sum_{i}\log\sum_{k}p(x_i,z_i=k\mid\theta)=\sum_{i}\log\sum_{k}\pi_k\,\mathcal{N}(x_i\mid\mu_k,\Sigma_k)",
    "mle": r"\hat{\theta}=\mathrm{arg\,max}_{\theta}\ \ell(\theta)",
    # --- Partie II : EM classique
    "jensen": r"f(\mathbb{E}[X])\ \geq\ \mathbb{E}[f(X)]\qquad (f\ \mathrm{concave})",
    "borne": r"\ell(\theta)\ \geq\ " + E + r"_q[\log p(X,Z\mid\theta)]-" + E + r"_q[\log q(Z)]\ =:\ \mathrm{ELBO}(q,\theta)",
    "Q": r"Q(\theta\mid\theta^{t})=" + E + r"_{p(Z\mid X,\theta^{t})}[\log p(X,Z\mid\theta)]=\sum_{i}\sum_{k}r_{ik}\left[\log\pi_k+\log\mathcal{N}(x_i\mid\mu_k,\Sigma_k)\right]",
    "r": r"r_{ik}=p(z_i=k\mid x_i,\theta^{t})=\frac{\pi_k^{t}\,\mathcal{N}(x_i\mid\mu_k^{t},\Sigma_k^{t})}{\sum_{j}\pi_j^{t}\,\mathcal{N}(x_i\mid\mu_j^{t},\Sigma_j^{t})}",
    "lse": r"\log\sum_{k}\exp(a_k)=a_{\max}+\log\sum_{k}\exp(a_k-a_{\max}),\qquad a_{\max}=\max_k a_k",
    "argmax": r"\theta^{t+1}=\mathrm{arg\,max}_{\theta}\ Q(\theta\mid\theta^{t})",
    "M": r"\pi_k=\frac{N_k}{N},\quad \mu_k=\frac{1}{N_k}\sum_{i}r_{ik}\,x_i,\quad \Sigma_k=\frac{1}{N_k}\sum_{i}r_{ik}(x_i-\mu_k)(x_i-\mu_k)^{T},\quad N_k=\sum_{i}r_{ik}",
    "mono": r"\ell(\theta^{t+1})\ \geq\ \ell(\theta^{t})",
    "taux": r"r=\lambda_{\max}\left(I_{\mathrm{comp}}^{-1}\,I_{\mathrm{man}}\right)\in[0,1)",
    "bic": r"\mathrm{BIC}(K)=-2\,\ell(\hat{\theta}_K)+p(K)\,\log N",
    "aic": r"\mathrm{AIC}(K)=-2\,\ell(\hat{\theta}_K)+2\,p(K)",
    "icl": r"\mathrm{ICL}(K)=\mathrm{BIC}(K)+2\,\mathrm{EN}(K),\qquad \mathrm{EN}(K)=-\sum_{i}\sum_{k}r_{ik}\log r_{ik}\geq 0",
    "pK": r"p(K)=(K-1)+KD+K\frac{D(D+1)}{2}\qquad (D=2:\ p(K)=6K-1)",
    # --- Partie III : inférence variationnelle (cadre général)
    "bayes": r"p(\theta\mid X)=\frac{p(X\mid\theta)\,p(\theta)}{p(X)},\qquad p(X)=\int p(X\mid\theta)\,p(\theta)\,d\theta",
    "kl": r"\mathrm{KL}[q\,\|\,p]=" + E + r"_q[\log q(z)-\log p(z)]=\int q(z)\log\frac{q(z)}{p(z)}\,dz\ \geq\ 0",
    "decomp": r"\log p(X)=\mathrm{ELBO}(q)+\mathrm{KL}\left[q(Z,\theta)\,\|\,p(Z,\theta\mid X)\right]",
    "decomp_em": r"\log p(X\mid\theta)=\mathrm{ELBO}(q,\theta)+\mathrm{KL}\left[q(Z)\,\|\,p(Z\mid X,\theta)\right]",
    "qstar": r"q^{*}(\theta,Z)=\mathrm{arg\,min}_{q\in\mathcal{Q}}\ \mathrm{KL}\left[q(\theta,Z)\,\|\,p(\theta,Z\mid X)\right]",
    "elbo": r"\mathrm{ELBO}(q)=" + E + r"_q[\log p(X,Z,\theta)]-" + E + r"_q[\log q(\theta,Z)]",
    "nh": r"\mathrm{ELBO}(q(Z),q(\theta))=" + E + r"_{q(Z)q(\theta)}[\log p(X,Z\mid\theta)]+" + E + r"_{q(\theta)}[\log p(\theta)]-" + E + r"_{q(Z)}[\log q(Z)]-" + E + r"_{q(\theta)}[\log q(\theta)]",
    "dirac": r"\mathrm{ELBO}(q(Z),\delta_{\hat{\theta}})\ \approx\ " + E + r"_{q(Z)}[\log p(X,Z\mid\hat{\theta})]-" + E + r"_{q(Z)}[\log q(Z)]=\mathrm{ELBO}(q(Z),\hat{\theta})",
    "mf": r"q(\theta,Z)=q(\theta)\prod_{i}q(z_i)=q(\pi)\prod_{k}q(\mu_k,\Lambda_k)\prod_{i}q(z_i)",
    "mfupd": r"\log q_j^{*}(z_j)=" + E + r"_{q(z\setminus z_j)}[\log p(X,Z,\theta)]+\mathrm{constante}",
    # --- modèle implémenté (Bishop 2006, section 10.2)
    "priors": r"\pi\sim\mathrm{Dir}(\alpha_0,\ldots,\alpha_0),\qquad (\mu_k,\Lambda_k)\sim\mathcal{NW}(m_0,\beta_0,W_0,\nu_0),\qquad \Lambda_k=\Sigma_k^{-1}",
    "vE": r"\log\rho_{ik}=" + E + r"[\log\pi_k]+\frac{1}{2}" + E + r"[\log|\Lambda_k|]-\frac{D}{2}\log(2\pi)-\frac{1}{2}" + E + r"[(x_i-\mu_k)^{T}\Lambda_k(x_i-\mu_k)],\qquad r_{ik}=\frac{\rho_{ik}}{\sum_j\rho_{ij}}",
    "Elogpi": E + r"[\log\pi_k]=\psi(\alpha_k)-\psi\left(\sum_{j}\alpha_j\right)",
    "Elogdet": E + r"[\log|\Lambda_k|]=\sum_{j=1}^{D}\psi\left(\frac{\nu_k+1-j}{2}\right)+D\log 2+\log|W_k|",
    "quad": E + r"[(x-\mu_k)^{T}\Lambda_k(x-\mu_k)]=\frac{D}{\beta_k}+\nu_k\,(x-m_k)^{T}W_k\,(x-m_k)",
    "vM": r"\alpha_k=\alpha_0+N_k,\quad \beta_k=\beta_0+N_k,\quad m_k=\frac{\beta_0 m_0+N_k\bar{x}_k}{\beta_k},\quad \nu_k=\nu_0+N_k",
    "W": r"W_k^{-1}=W_0^{-1}+N_k S_k+\frac{\beta_0 N_k}{\beta_0+N_k}(\bar{x}_k-m_0)(\bar{x}_k-m_0)^{T}",
    "elag": E + r"[\log\pi_k]=\psi(\alpha_k)-\psi\left(\sum_{j}\alpha_j\right),\qquad \alpha_k=\alpha_0+N_k,\qquad \psi(\alpha_k)\approx-\frac{1}{\alpha_k}\ \ (\alpha_k<1)",
    "Epi": E + r"[\pi_k]=\frac{\alpha_0+N_k}{K\alpha_0+N}",
    "rm": r"\alpha_0<\frac{d}{2}\qquad (D=2:\ d=5\ \mathrm{pleine},\ d=4\ \mathrm{diagonale},\ d=3\ \mathrm{sph\acute{e}rique})",
    "elbo_gmm": r"\mathrm{ELBO}=" + E + r"_q[\log p(X|Z,\theta)]+" + E + r"_q[\log p(Z|\pi)]+" + E + r"_q[\log p(\pi)]+\sum_k" + E + r"_q[\log p(\mu_k,\Lambda_k)]-" + E + r"_q[\log q(Z)]-" + E + r"_q[\log q(\pi)]-\sum_k" + E + r"_q[\log q(\mu_k,\Lambda_k)]",
    # --- côte à côte (diapositive 23)
    "c_em_obj": r"\max_{\theta}\ \ell(\theta)=\log p(X\mid\theta)",
    "c_vb_obj": r"\max_{q}\ \mathrm{ELBO}(q)\ \leq\ \log p(X)",
    "c_em_e": r"q(Z)=p(Z\mid X,\theta^{t})\ \Rightarrow\ r_{ik}\ \ (1.13)",
    "c_vb_e": r"q^{*}(Z):\ \log\rho_{ik}\ \mathrm{avec}\ " + E + r"[\log\pi_k],\ " + E + r"[\log|\Lambda_k|]\ \ (1.22)",
    "c_em_m": r"\theta^{t+1}=\mathrm{arg\,max}_{\theta}\,Q\ \Rightarrow\ \pi_k,\mu_k,\Sigma_k\ \ (1.14)",
    "c_vb_m": r"q^{*}(\theta):\ \alpha_k,\beta_k,m_k,\nu_k,W_k\ \ (1.21),(1.23)",
    "c_em_out": r"\hat{\theta}\ \ (\mathrm{un\ point})",
    "c_vb_out": r"q^{*}(\pi)\,\prod_k q^{*}(\mu_k,\Lambda_k)\ \ (\mathrm{une\ loi\ approch\acute{e}e})",
    # --- décision statistique
    "tost": r"H_0:\ |\mu_d|\geq\delta\quad \mathrm{contre}\quad H_1:\ |\mu_d|<\delta,\qquad d_r=A_r-B_r",
}


def rendre(nom, tex, taille=26):
    fig = plt.figure(figsize=(0.01, 0.01))
    fig.text(0, 0, "$" + tex + "$", fontsize=taille, color=FONCE)
    fig.savefig(os.path.join(SORTIE, "eq_" + nom + ".png"), dpi=300, transparent=True,
                bbox_inches="tight", pad_inches=0.04)
    plt.close(fig)


if __name__ == "__main__":
    for n, t in EQ.items():
        rendre(n, t)
    print(len(EQ), "équations ->", SORTIE)
