"""Core threshold equation, matching the original frozen v5 model."""
from math import isfinite

def s_star(F, n, R, T, E, U):
    if any(not isfinite(float(x)) for x in (F,n,R,T,E,U)):
        raise ValueError('All model inputs must be finite.')
    if not (F >= 0 and n > 0 and R >= 0 and T > 0 and 0 < E <= 1 and 0 < U <= 1):
        raise ValueError('Invalid costs, amortization, transaction count or proportions.')
    return (F/n+R)/(T*E*U)
