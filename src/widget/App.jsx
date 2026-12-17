// v2
/* eslint-disable */ // v1.1
// FF_MOUNT_FIX
if (typeof window !== 'undefined' && !document.getElementById('ff-widget-root')) {
  const _c = document.createElement('div');
  _c.id = 'ff-widget-root';
  document.body.appendChild(_c);
}
import { useState, useEffect } from "react";
import { sbTrack } from "../track-sb.js";
import ShareResult from "./Share.jsx";



const FF_LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAIAAAABc2X6AAAe7UlEQVR42u18eZxU1bXuWmvvc05VdfU80BMzMgsCKigg4lWcQEw010jM4BCTGL0vkya+DCrxmRuHGOc4JOFq8tQYTYIzGmcFBREBmWfopkd6ruGcvfd6f+xT1dVNoxg17737S/2q63e6urrqfHutvda3vrVOAfzr9t/7hv/UD8PwExEBAJjD5zl79P87YEQkQkQEAGOMMXyohSAiBGAAY/gzxf+ZACZCIjKGjTF9P03kxaKxWMSRDiAopRLJdCKZMsrvh18QGeZDLdD/Q4CFEACsdYgzP79wwoQjpkwePXniiNEjKgdXF5WVxAuiggSDCTid6u7qam3r2rf/wNadzeu27F+zYd8HW+qamlpyLW+M+RRNjp8iVK21Pa6pqTl13gkL5p9wwqzJJRXVAAjQDekDHY0tzU0tbW0dyUQPa+VJyI/J0gKvvDgiClxwAZKp9rr2Fe/XPfPGjuff3LplWx0AA4AQaMyn4+n4aUDNGgFPnTf3wgvP+dzCE91oNUBn/a5Nr7/+7orl6z/4YOfevS0HWrt6utO+URoMAyOAAPRcWVQYqRqUP2ZEydETBx0/uXrK6BKZ73Q2dv991f6Hntn47OtbUokEAAhC/YmdHD9xTCKtNQCee86C73/vohnHzwbQ2ze/+9hjzz/3zPL1a3e39fQASBdcDz1HCiQkQgYDwIaNNlob7asgDQFDGkALlKOHFZ80vXbhicNnTxrkOeLN9a33L934p+c/SCWShMCAn8TW+EkMa/fq7FnH/Xzxd+fMPQWg59mnnr7/3sdffem99kQ6BvF4JN91XQQwrA0bY7RhG4wMA1vMAAwIAAzADNpXKqHTAGkAOmZCxZfOGHPuiUPLCrxX17Xe+uj6517dBMCfxNT/IGAphVK6sLDw+sXfv/w/vgrgPffk3266ccmbb2wQEC2Olbiuy4atAZm1AcNsAIDBWMwMhi1gZgBgYIZwmyIBIiitkjoF4B8xtPTSs8d/ce4QV8pHX6+/8Q+r99W1/sOY8R9yY9TazJp57P33LR47/pjtm9+++ke3Lf3rchcKSgvLBFGgVK8lWTNwxqrGorKP1rwMzMyAkFkRtgeIgAgMnFQpgGDa+EFXnn/kyVMGbWnwf/7Q+8++usUymI/r3uLjokUEY/jyb13wp8duLq+o/M3td33lgmvXrtlfVTg4P1ZgtFFaGdaGlWZlQBvWJrSwNqAZ7BLk4rewDYRQreHYgDGGDRtHCElyb1PHE6/uak3o2eMKF86oceL5Kz5oZGOI8GNBFh8LreWDt9581eL/dVV3e9OFF1x1461/jmN5WUG5NkYbZTh71xYYICMxEAMCkgFkJkZiRGOfRwQkIAptywAI1uhsc5J1CSkcYFy1sWH55gNHjihcMLVs6JCKN9Y1ptPBx8KMH8u2iGLJ/ddccOEFm9e+c/6ia9Z90DS4eDAY1KyZ2bDWRoWmY8PMSNCV7E5DYFlj5tHSEvtryKZtZIhIL4dahnsbenk3C4G+ShcXRn5x6dRTjix5aVPPVfesbGvrJsLDpGV4+PvWGPzDb3+66MJFK1556QvnXdvWhJUlg5Q2xmhmw8DahA7MYO1jEqlg+rRJ02aMcaRg1hBGJg3MYO3Pho0B4ECpN1dsWb3+A1c4nDl17gM7g5kw0Eo6uPiio845dtDr23q+d/fKzo4EHt5+xsOPyXfd8j8u+97Fb734ysJzrgsS0dL8UqW1jUYmjE8mCxiRu1PpH//okp/94lKAACANYACCzN0H5YPRwBqMAqWAGBRe8d0/3/n7v3nC04ahr22zxRWzTUsGBV974eRzp5W9sCV51T3vBGmfcyqwfxywRfuDK75w0+3fXfvW6nkLrk11RUriJUplvZdtmmU2BowxGgl70ompkyYuX/O7p/765DXXLYEA7dJAuFE5zEQhKuN4cNNPFs45YdKY6dfv2L3bEa4xnIM2x7c5rE+YDQq+4ZKjTh1X9PC7nb988F1B8EmpmBAEACefOM0kn9m/ZcnoIYPzRNWw4ok1+WOr46Mr80YNio2siA4viwwtiQwu9mqKvKpCd1BxtBIgevnXv2p47cTREwCAIArgArgADoDM3AWAACAACQAzpo3nrt+de+ZMAPBkTKIn0RPoCnQJHUKHUCJKQokgEaQgB4FiMfeB7x37zq9OOveUsZZ+fkQl9+FVHhsuLy/5/V3fYhVcdNFtO/b0lBeUBCoIkw0bw1qzzg3O1tQAWhAjJBhBUDTmeVEZiUovIr2I9DzpedJ1hecK1xVexHEFEQBxOqAcT85aNfesMk7LxrAQIpEIFj+8qbnbv3Ru5bgjBmnD9KGY6cNjlWH+9XVfqh0/5PqfPvTsG5triir8oBdtJrVm0izrDIWyVFkBpBAtYTbGGG3v2mSesj/hEYJB7VvWAZmcxH12JWLfzag1O8LZs7/z1qd25zvmivkjI1EPuM/rDhewpcpnnHLMokv+bcXS135x5/OV8SqlTZYbGlaatWGtrWHB/klntqhBVIZTqXRaEAsCEkCChQAhkAQIASSQCAQhERBBKh1w4COYrE0Z+m3IAfanNuwI58V39i5d0za12vn8iSMNMx0aMR3KtswciUZ+9bNzVEfnd3/yGJiIFDKTeLKeHFo1i9OAsewKAPbsbSKE444erU3QnU4kg0QqSKaCREol0iqZVilfpXyd9nU6FaSNgelHDUPWdU2d0Es8BgixiH1DLdt8Lx54dmdde/rfjymrrio25pCY5cDmJVTaXHL+CWNmjvrN4sdXrNtdU1AbqCDDinU2D+Vy42wEZs2uiCx7+d2VL6958NFvfvmLM1PJtNKMYCQZsFlMB2yUUjpQmsDEos78uUOWvbBx5fu7BDn9taEQvMXK4Q8AMgCgMSyF03yg++G3mn40f/B5c4be+kgbHn5aQkQAjsfzNr3803ieN2nuja2tHPdixtj6RmcxZ9By+Jj5FYARIVB+eVnR9deeM2/OEQ5gZT73pFRHj49sWAWsAh0ELvj5DjR2qSDQf1+1/5o7Xz9woEeQyBF1Qq4JVjHgXsUTcyAQIgA6Ht1z+ZEV+e4379+wZ98BQjwscUgKAoBLvzyXU/914w8WAkSqC0aWx4aVxYaURmuLI9VFXmWBWx53S/Oc4pgsisrCiCzwRNwTcVfEHIo6FJUUcSiS8SAEkJuWfv37Xz223yqfM3fE+j98Lh51czKDQzb3oCSQ9timouxx+CvITLpyBLieiAKIBbOGv/XL2d8+d5J9r8Paw9oYIeUVi45J7Wm+95FVeaJAG8uNTQ55NMC99gw9OePYkCnuHRKeEwHASCRWOWFSQWUNkPS8mBAR142icIorymvHjIzF4wDgSJdI2LfMJiXrOZwTeDk3XrMtEdE6tkDnldUtO1r8OaPyiovzjGE8aCfjgMF51owxrz/57YeXrFh05ROV8Uqlja3gM1GKbRFn97DhXKiAlP0UFoIClV545nE337RoaKWAhN/ZlkTlq3RaBX7g+zEXY9LUtfo/vXvFo0+vkcLRxti3MZxVedGeJtokjBmBJHzWFnGIgI4QSR1cfOaIi2eX3fBM/VOv7ThYJxg4aC2aPxnYLPnLGgEeA2TR9loy3LdhxLKWIEIA46tU7xsFAAAVpdGhVe7F31zip1OeI4wK2JYcxqhAB5rvvnpuTUVMaaN0uu/mksZkyCRbQ4aWx2xiZqsVAAAYBgTx2tr2844tmT268Kk3yLD5sCiNiFqbaCyyYNbQPWv3vrV6X9zNU1pxtjawdV9Gwch6HDALgekgCSAnjht/7DGjh9UWS0GI4Pv+9MmVfkNrRXFFIhkga2M3iGEGw8YQQXtnMHNy1dXfnOc6koECxTvrOl5ftaOuvh4ACUW2DLK9GuZst6ZPXDPAHsqddT0b96fHV0WqKvL3N3T0q6JkPy6pNU+ZUFM7suie+1Z0p9LleQVKa8MhQgN2wbMyRRiiLdpjp0697tpFp505FkgAJIB90Ap0GhIJ6En+4oYTwWgIfEinIVAQBBD4EGhAbGtPnFxRcdbsWiABSCAdiEZ72vj2Rz+4/vanE4kuQsnMCGihYca5MZOgQuszkECl1codiamDIxOHFu5v6CAEzYeyMAAAzDlmKAAve3MngOTQFqEnA5ucJGTRGiJMB8mvLVr4299+nSKppx598bG/vL1le7PvKytXEKIgDJTK8ATupYwMjCgF2c+w+zXiiSNHV1z0+SlX/2jW8UcfcfbFd3Z2dRCSMdmkZNMT2uSEiMCA4TOMQOt2dKeOL5w0JP7C2x9aMFp2svSe83tW/mBYVYWLxcWRygK3It8py3NKYrIoKgsiIt8Tea6IOSLqUMRzogBw5rw5HCxt3HXHqSdN+tQaVFL+/MqzOPjjw/f8EIAESQRh6yRCh8AhcAV4AjwJEQeiDsRcyItgvguFJfHyh75/7D2XTZGOPOQetqVCNBaZOLxo4/bmuqaeqIzpjJ4aMkcbn7OCE7JSqqS49N5bz+s5UH/aglveW7cr4sSs6SHUPfqVsnwQecp1sYzTEmqtf3rT0vHjRnzx4tN+/cCyt999TwpHa86yDuyfaBAQGcBB7OxWdW16XJVbVhJtaOzKZSDUrxKprcyvKY9+sL010AEJtNJUpnAJVShGzoZlzWrROTNqxhddc83j763bFfPiShmltc7WRpkKyZ4rhdoYWxXW3gnDGwDY1KeUEUIiwnW3PA2ozz1reqirWVgZePbfwx8MvRqJFMC+1qA4StUl0X6rKvsBHlyZ73q4eWcrhPGwXwbiXJHJGAagL5w5LrG77nePrCRyAqVzrMoZszIRsVFhVfEREoy0MVdrwyw2bd5/YNueSaOLIBOnQhodBmfMEA8A7k3XCFjfqoWgqiKvnxfJXHcC4MqSKBizu74bgDJ+mdHKc0iVBaO0jkWjR44qWLtmb1t7p0OuMaaPLsNs6YfSAUBk+tHjZk0bVlORJyUJKWwbGQgRSTMI1926pf6mu/5CKCxTJiBf6a62jqI4ARAyZDrnYdbtU/qihYAAKAAPdBrDUBZ3PqJaKi3wIFDNbUkAzGzdPhVCP0bveSLmYXNrN6Kx2aL3NSFaVDo4euqUxd+eM/0IEXV8BOW4UrgCXAlSguMCOWAEDC7/5f/cDWCEcJQyGbtwZ0dXR1sbACGSNirq5s8/ddwjS99x0LUlRSZKZ82GBNidMMpgQVR+BOB4VPhpv6s7DYA5CSlDMDKPwLY2Y2YwOrDhLPMayPFkVFp9fv6/3fej6a6q7+gMTMQtLIgICSDIZk5QDKgh7r70yMrrbl1GKMJ+OgMASKSTz7uPmR2UzFxanH/td8+4aEGt1KnHX9iqlLIZOLOdCYEAUIBI+6BRxKMS+kqZsl/N6QjwgyAV6L4ZkzONn2yo5d4YaTQbnatIhGgFaR3MOGbq734yw+/Y0Q1ebU1xQ3v6tbWNPWmNJJAEADCgb+jN9+p+8+DKZMrP8CobqonZRJ3CnmTScDchdXUFT/xtTambfG1lA2tAJmvhrDPbuEUAWhMDxTzRTyrpb2GrwGHvPs8hCcA5XK43u7BSYHTOslkCgWyU68Vu+cEJTrA/TZGKsvivH11305J36xu6DiUrWbSYOXVBlNa4cN6UTVv3LlvVJoG0Mq+9u3vz7gP1LR0eUm8As1AttQ6lATtQ81GKRyqtANjzKNsT4d68xFZi6CsigtHKljW93g4sCJXmk2YeMWMctTZzRVXBzQ+uvfLGVwBywk5IjW0+IUthc2wlBEoAb+LYMr87AegKBEDNwI0t7R6JTM2ImfehzEoRADpSSkHpIJvteWDAHd1pYIjnuZkCsI9JM8whFzYbrY1WORpq74KcPruWHFNQEK1rSS++Z7nrCAsshzCgFeKATe4SoJ0EYqcAyk+cWQs97fRkgaQkGzBgJCGzyYGaKZcACcluk4jrOpKSfth5zZ6U7KcatbSn2OiSAhey6Tfs33K2NMtGadu8D1u/4bPhK+xKHTE4Dpq9wujzL2zs6rJl44CZWGDOqSOSAOlKNx2Ik44ac8T4PNMar41Udgb1kkib4FDpHEOCTAgiP8+JudSZVId2aQYAaDyQ9H1VXR7ru1H7K6SYIxpqpdgY6FOthbs+5gIINJpLS/LPPn2KFKQ1Z+o1tMRFa73slY2+MoSEAAQkSLrC0T4ViaprrptugkRNmf+di0b/+O6eqOwQEpWxir/u3b29gRoJyQCWFUcdic2d6UMCtqdY19zT2e0Pr4pD7uxIRkUbaAlYB8oOLPVx52z8IPI70wtn1Sw8aQiwsZGBldGak6kgvzDy+qq6Z1/+gAjBFp/AWpu0NkMKq2+/+YwZs2M9u5sbG7sv+lxByp/86yWb2oNmyqhImNU8OAzUiIKQEGRNRQQE7u/wDw0YGAAaWpN7G7pGVMWldJTWYQ88S7Nyeh2IYebVOjctcZ/1Qw49XgcYqLDRr1krEwTaQ9y5o+nbP39BayPJEY7I87x4LFZdUTr7+LGXfm3qqNGeOZBAMMlk0NLY8R9fLDh+ypRHnml4f1NzY1tbTzqZSKWU0bY2DOfYAIHJQXdYlduTTu9rTh4yDzMDIabSauOejplH1VSWR/ft73ZJsMmNUr0DodlqRwVhYQB9tnc4twCBJoBNu9o3724XyMYwG9DaaGV21nXe95cNO/Z1CHI065FDyubMHD5tXMWpJwwZOrEC2ru7tjUhcE9nwhhWGlqaEnOOyptz3Mj31pe+8n772q2tL7y2q7WjxwaqTOhC1liQFxtZ7e5v62xo7ek3vNpXACAADau3HDjjuMFjhxXv299OKM0Am7j3GBm00kabAWVBrVmlVcQTf3h6yw33vT1w8kVpjAHELdubtmxv/j1QcWH0+GnVP7x40owx8fp93amkikbceNQpH1TwxGtd9z62bu3m5u5EUrFCtB2GbNFFREIHVFOVP6RCPL2iW/lBP3WaDtb3V21qTSeDYyeU5q5NH/P2TcRa64P17rDtq3XgKx0Yx5GC0HWkIJG9O0JmNHe0ZQARGoSWjtRfX9ox92vL7v3r/uLiqGHMj7mlgwp/9pvGr1294tXVu7sTPYwBkemlOUDWwgKFAjlxTGFRHq/a1h5a8VDEw45JbNzdsXVv+3FjS6KRSDqliLAPXOwPTCud2xnJvIoBwCgTBBqRrKKN2GdA1vRxf8tgjSVYnhBG+5ddv7w0f/bcCfHCguhtDx+4449rY5G00BAYbXNmL4VGQiBEQUAuRWZOze9Jp97e1BJuq0MJ8QwgCFNp9dra5lGDIkeNKzegLC/K+s3BDT0VqFyXzpUytDKBr30/qw1j39SGBy8hESpjlDaCACG44Z5NTkTubIA7H9wQcdO+Ukrr0K6hM5O9E5JAoRQNqSmdPj7y3q7uvXXtiNDP+2hAV1z2boPyg9NnVIfTNpBxnNzzzJy2lThy6+rs31WgfF8F6YD7rAj20WWyfAOQkJQJigrjgeG0Up6A93c1b9yTeumd5r3dzQaVMsoAm4wMj+G8jS2SSAqpjTt7xqAhFeKpFfXARhB9RKvFGEaEtdvbVm1qOXF8UW1VcWCCbCehN/XkKFPhrMdBVQUAaG2Ur1Wg+zKTgTsfVnQdNXzQH3915rknjUTBQMZgevm6tlUbWzSmAh2YTLc9Z3FD1kEo0IiCaNE588rr21LPLd8VktaP7C0RotbmiTf3FUp99pzBDLpPXwd7ex/2OaW0VmbAzo0KdNoP0r5S2hyKC/bWdmEjhUWQJAJANMDAauPOrl37O4G1tj2tXnYVbl0AIhCOcHxfzjyuduZk7/E36lpbOwUNMMg0AGBr5BdXN67f2TZ/amn1oGKlFWEuHs61sFZ21moAGTLqiZgrog65kg7lzL1vyYCAW3c2femHL/7pxe1GsdYskf6+fM+6rQ0OgrFj2dw7Lo9ACIJQEArBMuYVX7KotiedfuBv6waeFxgQMAMQYjKlHn69vtTlC04dbnVvzvGk3jTMoLUhu1UO+oT121ve3tC0fG397rp2GGCICrkfW2WW6LR2JBwCQmRmAbSrsae9SwtbmvZ6chioCIlQutJLp515J4+cOyt/yfM7t+9oFIeYzRu4mWZHBp5ftX/+0RULppS+sKr6vQ11UrjabkXONvAwmVbtnany4hiSZGOyhSczANDVd6/KcV+ROQOEfi1P7n2SGQQSMyKgYY5E8p7+7dfWbt53+eK/eEKyQevGdjDEmleSRC0rSqt/cNnw1gOdNy1Z3isEHOaMhz2BIDD3PrdLJZKXnzUiFo2y0TmdUGYGOym8fmf7yEGxobUlgIbCNB8OYlhnIxSIAvrPZ2BOiAv/gFmzAwgig2b40MqZs4rB9BgwggiR+jgzCIGOJ73Aj13xzcljpkWuf2D1vn0t9pqajzfFYwwLwve2tv357cYJZfSNs8doNoTYR6hAAIDnVjZGUf37yaOZgSi3ssdsGypcQu67aw8RxyydkEIwwxfPmAB+YulLuwCQudeTEQQhCZSudNM9ct5JR37jstrlb9Td+dDrgvCgEZHDHh8mxHW7O6eMKDxhfFFj0tm8q9mRDhu2bTsGJqS9zYnJI4pOmVa5sQl27mmSQlg/yJBcyIo2iP0UCsz0DzKNBEREFCQcIXqC7qMnTLvz6qlr19Vdd89KyQRMBEKgsOqPQMeVEfadYbUj731ghnRSCy55sLHpAOKHTROLj5yjDZTZsK/7xHHFx08o3dio9jW0OdLJMici1Fptqe85dWrZ3Kk1dV1y267GjLiLfelM1tgDnk8v6wpYB0YdPXnqQ4tnlRepi655Y+uelohw0PYhQRIKAY4rIpLdmDPo7ntPnnB87NIr/vTCq2uFoA+fI/4IwJZsHuj097X5p4wvnDFx0Hu7k02tHY5wMsUxCxLN7YnNdYmTJxfNn1FdO7SmI8k9KWOYSAgkQUKKsF6Q/R9JIAkkSfYuHC8SGTWs6tLzjr/zO0fVlPqX/efbj/99a7702NjiXgiUAqQjIi5GhCq56bYz5n2l6tc3PP/Lu56SIiuYfbLxYTspcfbM6ivPGtngOz/+r42btjW40lPKjkADEWijxgwt+t4Xxh43rpyF19StupMqbKSzQWBLagkJyRZySIIOuolY1BlWESuJ47tbmn/2wIbn3tyXLx02RCgIiMghlq70JHsyKLv+ljPO/86ox3730nlfv4Nssf1Rc0qHOxFvMZ9/0uArTh/WHLg/f2TbqrV7XOHa8R5gJkJlFAAdN7HshCPLjqjOy49JO/fCxmS9mDL6sRBCSJJCECEgigz4QMPOxuTLq1uef6uhI+kXSM8wEggEIckhcFzH47TId6p/cdtZn7t0+NN/euPzX7lZ+T4f3lWqH+OqFov5nBNqvjN/RCCjtz29729/30JAUpA2hoER7XU5KvNyPMRHYjZaZ+XVjCKFxoACAwARcB0p2WA4mwXSIddzvHSPGF416qbfnDbrrNon/vjqokt+5afSeNiXAHyMizyYQRB+sKtzZ0tq+oj4aVNKiweVrtnekUylXCERyCrjgqRAyqbTbIMr9261cvtoe8ZZ8VGgiEjXI5cy0ZhACpSe9AR7QSp2ypzp9z96+oRZxXfd8uRFl92hguDwL3j42JfxWMw79/e8s619dE1s3sSi6ZOqGrp4V32HYXaFsDg506JGJESi3oxDhISIhJQ5JkR7UUtmX6NAFshEKDO5x3OE66ecsrwhV151yg33HpsXS377igcX/+f/zs7BflbXLWUxt3Skl61uFpLmjMk//diqqpqSPc1+S3uPYXBJEtmuT29/P3ucue6MQlEGwwYxAhEKgYJQChREUpLjSleCE/iOx+ULF8y46765p3y5evWbWxaef8fSZ5YLQZnZis/+UrysMjZtbMllZ448bmxpc4qWrmz766t7t+9uA1AOCCmIsz3IvkPemENKMpvZlgFCoBQkCEgFGBi30Cs9cc6Yb31j4nELKoKW9sW/evnGO570074UpD4qA33KF1vafqYxLCWddXzNojm1E4cXt/nypfUdz73d9P6G1s6eBABLQAcJCRCznTjs7VyHHi7s1VqsSWnUIF2ID60ddPLc4V8+b/ikOcWQTC955P0bbl+2dds+2477EPL4WQHOSlA2YMSi8rRjqj8/s3rqqGJ0vM37/RWbu1duaNuys7OpJZnWAYCxwwiUUWcyMUwwEIB0wMuP5g2uKTnmqMpT51SfPLM4NsxLNXY9uHTrXQ+tWLt+J/S5Vhn+7wDOzVgAQIKOGVN6ytSKWeNLh1XGUcjmHt7Z6O/Y7+9p8uubku2dQSLJ6bQBEI4UEc8pjLuDyuJDawrGj4xPHJ0/bnieWyogkX5zbfMjz29/YtmG+vpW+xGc0VU/ye1TuyTeRqeshhTPcycOLZh2RPFRIwpGVeVVlETzYh4KqRmVIQNEJDxPug7mRWXEE4DQk1Z7mpNrtnW8uqbhtXfrtu1oylwPT/zpfQHCp/8tD1bWzT2/gjy3qjRaXRKpKo2WF3qFeY7nCBIEAEnfdCRVQ1tqX3NqT1NPXVO3USp7ZkKQ/rS/5eKz+h4Pa3CLnD/m7rAzgZ/Fd1rAP+ebWjBb9A7IM3MuUOJ/6pe2/Ov2r9t/h9v/AWr0ncDNJyGxAAAAAElFTkSuQmCC";


// ═══════════════════════════════════════════════════════════════
//  PRODUCTS DATABASE
// ═══════════════════════════════════════════════════════════════
const PRODUCTS = [];

// ═══════════════════════════════════════════════════════════════
//  CONFIG — يقرأ من widget.js أو يستخدم القيم الافتراضية
// ═══════════════════════════════════════════════════════════════
const _EXT = (typeof window !== "undefined" && window.__FF_CONFIG__) || {};
if (typeof window !== "undefined" && !_EXT.SHEETS_API_URL) {
  window.addEventListener('ff-config-ready', () => window.location.reload());
}

const CONFIG = {
  // ── هوية المتجر ──────────────────────────────────────────────
  STORE_NAME:       _EXT.STORE_NAME       || "RihaFlow",
  STORE_ID:         _EXT.STORE_ID         || _EXT.STORE_NAME || "",
  WHATSAPP:         _EXT.WHATSAPP         || "212600000000",
  STORE_LOGO:       _EXT.STORE_LOGO       || "",

  // ── قاعدة البيانات ───────────────────────────────────────────
  SHEETS_API_URL:   _EXT.SHEETS_API_URL   || "",
  ANALYTICS_URL:    _EXT.ANALYTICS_URL    || _EXT.SHEETS_API_URL || "",

  // ── اللغة ────────────────────────────────────────────────────
  DEFAULT_LANGUAGE: _EXT.DEFAULT_LANGUAGE || "ar",

  // ── أنواع المنتجات ────────────────────────────────────────────
  HAS_DECANT:       _EXT.HAS_DECANT !== undefined ? _EXT.HAS_DECANT : true,
  HAS_FULL:         _EXT.HAS_FULL   !== undefined ? _EXT.HAS_FULL   : true,
  DEFAULT_SIZE:     _EXT.DEFAULT_SIZE     || "full",

  // ── العملة ───────────────────────────────────────────────────
  CURRENCY:         _EXT.CURRENCY         || "درهم",

  // ── موضع الزر ────────────────────────────────────────────────
  TRIGGER_BOTTOM:   _EXT.TRIGGER_BOTTOM   || 24,
  TRIGGER_RIGHT:    _EXT.TRIGGER_RIGHT    || 20,

  // ── Campaign Tags — التاجر يختار شنو يدفع هاد الشهر ─────────
  // خيارات: "decants" | "men" | "women" | "summer" | "winter" | "new_arrivals" | null
  ACTIVE_CAMPAIGN:  _EXT.ACTIVE_CAMPAIGN  || null,

  // ── Boost Levels — نقاط إضافية لعطور محددة ──────────────────
  // كيتطبق فقط إلا العطر مطابق >= 60% للذوق
  // 0=normal | 10=featured | 20=premium | 30=aggressive
  BOOST_LEVELS:     _EXT.BOOST_LEVELS     || {},

  // ── سؤال الميزانية — false إلا كان المتجر كولشي بثمن واحد ───
  HAS_BUDGET_QUESTION: _EXT.HAS_BUDGET_QUESTION !== undefined ? _EXT.HAS_BUDGET_QUESTION : true,
  // ce que vend le magasin: all | men | women. Hors 'all', la question «pour qui ?» ne se pose pas:
  // tout le rayon est deja pour la meme personne. La reponse est alors celle du magasin.
  STORE_SELLS: _EXT.STORE_SELLS === "men" || _EXT.STORE_SELLS === "women" ? _EXT.STORE_SELLS : "all",
  STORE_KEY:           _EXT.STORE_KEY           || "",
  // ── وضع الموقع العام: بلا زر عائم، والشراء عبر رابط المحل الشريك بلا واتساب ──
  HIDE_TRIGGER:        _EXT.HIDE_TRIGGER === true,
  MARKETPLACE:         _EXT.MARKETPLACE === true,
  PAGE_MODE:           _EXT.PAGE_MODE === true,
};

// ═══════════════════════════════════════════════════════════════
//  TRANSLATIONS
// ═══════════════════════════════════════════════════════════════
const TRANSLATIONS = {
  ar: {
    title:       "✨ اكتشف بصمتك العطرية",
    subtitle:    "واحصل على أفضل العطور المناسبة لك في 30 ثانية — من مجموعة",
    exclusive:   "الحصرية",
    start:       "ابدأ الآن — مجانًا",
    loading:     "نحلّل ذوقك...",
    loadingMsgs: [
      "جاري تحليل عائلتك العطرية المفضلة...",
      `البحث في ${getProducts().length} عطر أصيل...`,
      "نطابق اختياراتك مع أفضل التركيبات...",
      "تجهيز استشارتك الشخصية المخصصة...",
    ],
    loadingGift: "نبحث عن أفضل هدية 🎁",
    searching:   "نبحث في",
    perfumes:    "عطر",
    results:     "هذه العطور تناسبك",
    fromStore:   "من مجموعة",
    similar:     "🔀 قد يعجبك أيضاً",
    tryAgain:    "← جرب مرة أخرى",
    favoriteQ:   "أي عطر شعرت أنه الأقرب لذوقك؟",
    favoriteThanks: "شكراً 🙏",
    favoriteSubthanks: "سنستخدم اختيارك لتحسين اقتراحات العطور.",
    favoriteHint: "رأيك يساعدنا على تحسين التوصيات",
    buyBtn:      "اشتري الآن ↗",
    waBtn:       "WA",
    noResult:    "لم نجد نتيجة مطابقة",
    noResultSub: "تواصل معنا وسنساعدك",
    talkToUs:    "تحدث معنا",
    spraysLabel: "رشات تكفي",
    persona:     "بصمتك العطرية",
    poweredBy:   "powered by RihaFlow",
    statsCount:  "عطر",
    statsSec:    "30 ثانية",
    statsSmart:  "نتيجة ذكية",
    note_top:    "الافتتاحية",
    note_mid:    "القلب",
    note_base:   "القاعدة",
    showNotes:   "✦ عرض نوتات العطر",
    hideNotes:   "إخفاء النوتات",
    assistant:   "Parfum Assistant — المساعد الذكي",
    langBtn:     "FR",
    // Slots
    slot_best:     "✦ الأنسب لذوقك",
    slot_top:      "⭐ الأنسب + الأكثر مبيعاً",
    slot_sale:     "🔥 الأنسب + عليه عرض",
    slot_third:    "✦ اختيار ثالث",
    // Sprays
    sprays_1_2:    "1-2 رشات تكفي",
    sprays_2_3:    "2-3 رشات تكفي",
    sprays_3_4:    "3-4 رشات تكفي",
    sprays_4_5:    "4-5 رشات تكفي",
    sprays_5_6:    "5-6 رشات تكفي",
    sprays_6_8:    "6-8 رشات تكفي",
    tip_1:         "عطر مركّز جداً",
    tip_2:         "مركّز وفعّال",
    tip_3:         "متوازن",
    tip_4:         "منعش وخفيف",
    tip_5:         "صيفي منعش",
    tip_6:         "خفيف جداً",
    // Persona label
    personaLabel:  "بصمتك العطرية",
    // Decant hint
    decantHint:    "💡 إذا لم تجربه من قبل، ابدأ بـ Décante. وإذا كنت متأكداً، خذ الزجاجة الكاملة ووفّر أكثر.",
    // Gift badge
    giftBadge:     "عطور مناسبة للإهداء",
    giftPersona:   "🎁 اخترنا لك عطوراً مناسبة للإهداء",
    giftPersonaSub:"راقية، معروفة، وتترك أثر لا يُنسى",
    triggerBtn:    "اكتشف عطرك",
    // Empty
    talkToUs:      "تحدث معنا",
    decante:       "🧪 Décante",
    full:          "🫙 كاملة",
  },
  fr: {
    title:       "Trouvez votre parfum idéal en 30 secondes",
    subtitle:    "Et obtenez les meilleures recommandations en 30 secondes — collection",
    exclusive:   "exclusive",
    start:       "Commencer — Gratuit",
    loading:     "On analyse vos goûts...",
    loadingMsgs: [
      "Analyse de votre famille olfactive préférée...",
      "Recherche parmi plus de 200 parfums authentiques...",
      "Correspondance avec votre profil unique...",
      "Préparation de votre consultation personnalisée...",
    ],
    loadingGift: "On cherche le meilleur cadeau 🎁",
    searching:   "Recherche parmi",
    perfumes:    "parfums",
    results:     "Ces parfums vous correspondent",
    fromStore:   "de la collection",
    similar:     "🔀 Vous pourriez aussi aimer",
    tryAgain:    "← Recommencer",
    favoriteQ:   "Lequel vous semble le plus proche de votre goût ?",
    favoriteThanks: "Merci 🙏",
    favoriteSubthanks: "Votre choix nous aidera à améliorer nos recommandations.",
    favoriteHint: "Votre avis améliore nos recommandations",
    buyBtn:      "Acheter ↗",
    waBtn:       "WA",
    noResult:    "Aucun résultat trouvé",
    noResultSub: "Contactez-nous pour vous aider",
    talkToUs:    "Nous contacter",
    spraysLabel: "sprays suffisent",
    persona:     "Votre signature olfactive",
    poweredBy:   "powered by RihaFlow",
    statsCount:  "parfums",
    statsSec:    "30 secondes",
    statsSmart:  "Résultat intelligent",
    note_top:    "Tête",
    note_mid:    "Cœur",
    note_base:   "Fond",
    showNotes:   "✦ Voir les notes",
    hideNotes:   "Masquer les notes",
    assistant:   "Parfum Assistant — Guide Intelligent",
    langBtn:     "ع",
    // Slots
    slot_best:     "✦ Le plus adapté",
    slot_top:      "⭐ Adapté + Best-seller",
    slot_sale:     "🔥 Adapté + En promo",
    slot_third:    "✦ Troisième choix",
    // Sprays
    sprays_1_2:    "1-2 sprays suffisent",
    sprays_2_3:    "2-3 sprays suffisent",
    sprays_3_4:    "3-4 sprays suffisent",
    sprays_4_5:    "4-5 sprays suffisent",
    sprays_5_6:    "5-6 sprays suffisent",
    sprays_6_8:    "6-8 sprays suffisent",
    tip_1:         "Très concentré",
    tip_2:         "Concentré et efficace",
    tip_3:         "Équilibré",
    tip_4:         "Frais et léger",
    tip_5:         "Estival et frais",
    tip_6:         "Très léger",
    // Persona label
    personaLabel:  "Votre signature olfactive",
    // Decant hint
    decantHint:    "💡 Pas encore essayé ? Commencez par une décante. Sûr de vous ? Prenez le flacon complet.",
    // Gift badge
    giftBadge:     "Parfums idéaux pour offrir",
    giftPersona:   "🎁 On a sélectionné des parfums parfaits à offrir",
    giftPersonaSub:"Élégants, reconnus et qui laissent une impression inoubliable",
    triggerBtn:    "Trouvez votre parfum",
    // Empty
    talkToUs:      "Nous contacter",
    decante:       "🧪 Décante",
    full:          "🫙 Flacon complet",
  },
};

const QS_FR = [
  { id:"gender", q:"Le parfum est pour qui ?", sub:"Commençons par la base",
    opts:[
      {v:"men",   l:"Homme",    i:"👨", d:"Parfums masculins",      ic:"#1E3A5F", bg:"#1a3a6b"},
      {v:"women", l:"Femme",    i:"👩", d:"Parfums féminins",       ic:"#8B1A4A", bg:"#6b1a45"},
      {v:"unisex",l:"Unisexe", i:"👥", d:"Pour tout le monde",     ic:"#5F4A1E", bg:"#6b4a1a"},
    ] },
  { id:"occasion", q:"Quelle est votre occasion principale ?", sub:"On adapte selon votre contexte",
    opts:[
      {v:"daily",   l:"Travail / Quotidien", i:"🏢", d:"Léger et agréable toute la journée",  ic:"#1A3A5F", bg:"#1a2a4f"},
      {v:"evening", l:"Soirées",             i:"🎉", d:"Présence forte inoubliable",           ic:"#4A1A6B", bg:"#3a1a5f"},
      {v:"dates",   l:"Soirées intimes",         i:"❤️", d:"Séduisant et distinctif",              ic:"#6B1A1A", bg:"#5f1a1a"},
      {v:"travel",  l:"Voyages / Sorties",   i:"✈️", d:"Frais et adapté à toutes les ambiances",ic:"#1A5F3A", bg:"#1a4f2a"},
      {v:"allday",  l:"Tout",                i:"🎁", d:"Polyvalent",                           ic:"#5F4A1E", bg:"#4f3a1a"},
    ] },
  { id:"season", q:"Dans quelle saison le porterez-vous le plus ?", sub:"La saison change tout",
    opts:[
      {v:"summer",    l:"Printemps / Été",   i:"☀️", d:"Frais et léger",            ic:"#7A5C00", bg:"#8B6914"},
      {v:"winter",    l:"Automne / Hiver",   i:"🍂", d:"Chaud et profond",           ic:"#1A4A6B", bg:"#1a3a5f"},
      {v:"allseasons",l:"Toute l'année",    i:"🌍", d:"Adapté à toutes saisons",    ic:"#2A5A2A", bg:"#1a4a1a"},
    ] },
  { id:"character", q:"Quelle famille olfactive vous attire ?", sub:"Toutes les familles conviennent aux hommes comme aux femmes.",
    opts:[
      {v:"floral",  l:"Floral",             i:"🌸", d:"Rose · Jasmin · Iris",         ic:"#6B1A45", bg:"#5f1a3a"},
      {v:"woody",   l:"Boisé",              i:"🌲", d:"Cèdre · Santal · Oud",         ic:"#3A2A0A", bg:"#4a3a0a"},
      {v:"fresh",   l:"Frais et Hespéridé", i:"🍋", d:"Bergamote · Citrus · Aquatique",ic:"#0A4A6B", bg:"#0a3a5f"},
      {v:"oriental",l:"Oriental et Profond",i:"🪔", d:"Oud · Ambre · Cuir · Tabac · Épices", ic:"#6B3A00", bg:"#5f2a00"},
      {v:"sweet",   l:"Doux et Chaleureux", i:"🍬", d:"Vanille · Caramel · Tonka · Rhum", ic:"#7A3A00", bg:"#6a2a00"},
     {v:"clean",   l:"Propre",             i:"🧼", d:"Soap · Powder · Aldehyde",       ic:"#3A3A5F", bg:"#2a2a4f"},
{v:"musky",   l:"Musqué et Doux",     i:"🤍", d:"White Musk · Ambroxan · Cashmeran", ic:"#4A3A5F", bg:"#3a2a4f"},
{v:"aquatic", l:"Aquatique et Marin", i:"🌊", d:"Sea Notes · Marine · Ozone",     ic:"#0A3A6B", bg:"#0a2a5f"},
{v:"fruity",  l:"Fruité et Vif",      i:"🍑", d:"Peach · Berry · Apple · Mango",  ic:"#7A1A3A", bg:"#6a1030"},
    ] },
  { id:"impression", q:"Quelle impression voulez-vous laisser ?", sub:"La sensation que vous voulez donner",
    opts:[
      {v:"firstlook", l:"Mémorable dès le premier regard", i:"✨", d:"Une première impression forte et unique",    ic:"#5F4A00", bg:"#4f3a00"},
      {v:"attractive",l:"Présence qui attire les regards", i:"🔥", d:"Charme et charisme",           ic:"#6B1A00", bg:"#5f1500"},
      {v:"elegant",   l:"Élégance discrète et raffinée",   i:"🤍", d:"Distinction sans bruit",        ic:"#3A3A6B", bg:"#2a2a5f"},
      {v:"confident", l:"Force et confiance",               i:"👑", d:"Personnalité forte, présence assurée", ic:"#1A3A1A", bg:"#1a4a1a"},
      {v:"mysterious",l:"Un mystère qui intrigue",          i:"🌙", d:"Une présence captivante qui donne envie d'en savoir plus", ic:"#1E1430", bg:"#1a1030"},
      {v:"longlast",  l:"Une trace qui persiste",           i:"🖤", d:"Votre parfum reste présent après votre départ",     ic:"#3A1A0A", bg:"#4a2a0a"},
      {v:"luxury",    l:"Luxe et prestige",                 i:"💎", d:"Présence luxueuse et royale",ic:"#5F3A00", bg:"#6b4500"},
      {v:"fresh_imp", l:"Présence légère et agréable",      i:"🍃", d:"Ne dérange pas votre entourage",  ic:"#0A3A5F", bg:"#0a2a4f"},
    ] },
  ];

const BUDGET_FR = {
  decant:[
    {v:"any",   l:"Prix non important", i:"🌟", d:"Tous les parfums adaptés", min:0, max:99999},
    {v:"low",   l:"Moins de 100 Dh",   i:"💚", d:"Essayez sans risque",      min:0,   max:99},
    {v:"mid",   l:"100 – 300 Dh",      i:"💙", d:"Les plus vendus",          min:100, max:300},
    {v:"high",  l:"+300 Dh",           i:"💛", d:"Niche et luxe",            min:301, max:99999},
  ],
  full:[
    {v:"any",   l:"Prix non important", i:"🌟", d:"Tous les parfums adaptés", min:0, max:99999},
    {v:"low",   l:"Moins de 300 Dh",   i:"💚", d:"Excellent rapport",        min:0,   max:299},
    {v:"mid",   l:"300 – 700 Dh",      i:"💙", d:"Les plus vendus",          min:300, max:700},
    {v:"high",  l:"700 – 1000 Dh",     i:"💛", d:"Luxe raffiné",             min:701, max:1000},
    {v:"luxury",l:"+1000 Dh",          i:"💎", d:"Niche sans limites",       min:1001,max:99999},
  ],
};

const PERSONAS_FR = {
  "heavy-evening": { ar:"الكلاسيكي الفاخر", fr:"Le Classique Luxueux",  desc_fr:"Votre goût penche vers les fragrances profondes et royales — un parfum qui dure et laisse une trace." },
  "heavy-daily":   { ar:"الجريء المعاصر",    fr:"L'Audacieux Moderne",   desc_fr:"Vous aimez les parfums forts même au quotidien — une personnalité qui marque les esprits." },
  "fresh-daily":   { ar:"الأنيق المنعش",     fr:"L'Élégant Frais",       desc_fr:"Votre goût va vers le frais et propre qui reflète confiance et élégance simple." },
  "fresh-elegant": {
    ar:"المنعش الأنيق", fr:"Le Frais Élégant", icon:"✨",
    tags:{ ar:["منعش","أنيق","جاذبية"],  fr:["Frais","Élégant","Charme"] },
    desc:"تميل للعطور المنعشة الراقية التي تمنحك كاريزما طبيعية وحضوراً واثقاً — منعش يلفت الأنظار دون مبالغة.",
    desc_fr:"Votre goût penche vers les fragrances fraîches et raffinées qui dégagent une élégance naturelle et une présence assurée.",
  },
  "fresh-evening": { ar:"الحديث الجذاب",     fr:"Le Moderne Séduisant",  desc_fr:"Vous choisissez le frais même en soirée — une personnalité unique et distinctive." },
  "floral-daily":  { ar:"الناعم الرومانسي",  fr:"Le Romantique Délicat", desc_fr:"Votre goût penche vers le floral doux qui reflète élégance et raffinement." },
  "floral-evening":{ ar:"الأنثوي الفاخر",    fr:"Le Luxueux Féminin",    desc_fr:"Vous choisissez le floral luxueux pour les soirées — une présence inoubliable." },
};

// ═══════════════════════════════════════════════════════════════
//  SPRAY CALCULATOR — تلقائي بدون بيانات إضافية
// ═══════════════════════════════════════════════════════════════
function calcSprays(concentration, character, season, lang="ar") {
  const t = TRANSLATIONS[lang||"ar"];
  // an estimate from the perfume's own data: concentration, main family, main season
  const cv = { "Extrait":1, "Parfum":1, "EDP":2, "EDT":3, "EDC":4 }[concentration] ?? 2;
  const ch = { "heavy":0, "floral":1, "fresh":2 }[character] ?? 1;
  const s  = { "winter":0, "autumn":0, "fall":0, "spring":1, "summer":2 }[season] ?? 1;
  const total = cv + ch + s;
  if (total <= 2) return { text:t.sprays_1_2, icon:"💎", tip:t.tip_1 };
  if (total <= 3) return { text:t.sprays_2_3, icon:"✅", tip:t.tip_2 };
  if (total <= 4) return { text:t.sprays_3_4, icon:"👍", tip:t.tip_3 };
  if (total <= 5) return { text:t.sprays_4_5, icon:"💧", tip:t.tip_4 };
  if (total <= 6) return { text:t.sprays_5_6, icon:"💧", tip:t.tip_5 };
  return { text:t.sprays_6_8, icon:"⚡", tip:t.tip_6 };
}

// ═══════════════════════════════════════════════════════════════
//  SCORING
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
//  AUTO DESCRIPTION SYSTEM — يولد وصف حسي لكل عطر تلقائياً
// ═══════════════════════════════════════════════════════════════

const NOTE_FEELINGS = {
  ar: {
    // نوتات → إحساس
    "Vanilla":     "دفء ناعم من الفانيليا",
    "Amber":       "عمق العنبر الدافئ",
    "Oud":         "أصالة العود الشرقي",
    "Musk":        "نقاء المسك الحريري",
    "Sandalwood":  "خشب الصندل الناعم",
    "Cedarwood":   "الأرز الرفيع",
    "Bergamot":    "انتعاش البرغموت",
    "Lemon":       "نضارة الليمون",
    "Rose":        "رقة الورد",
    "Jasmine":     "أريج الياسمين",
    "Patchouli":   "عمق الباتشولي",
    "Tobacco":     "دفء التبغ",
    "Leather":     "قوة الجلد",
    "Aquatic":     "نسيم البحر",
    "Lavender":    "هدوء اللافندر",
    "Cardamom":    "حدة الهيل",
    "Saffron":     "فخامة الزعفران",
    "Caramel":     "حلاوة الكراميل",
    "Coffee":      "إثارة القهوة",
    "Incense":     "روحانية البخور",
    "Iris":        "أناقة الآيريس",
    "Sea Notes":   "عبق البحر",
    "Coconut":     "طراوة جوز الهند",
    "Mint":        "برودة النعناع",
  },
  fr: {
    "Vanilla":     "douceur vanillée enveloppante",
    "Amber":       "profondeur ambrée et chaude",
    "Oud":         "authenticité de l'oud oriental",
    "Musk":        "pureté du musc soyeux",
    "Sandalwood":  "bois de santal crémeux",
    "Cedarwood":   "cèdre noble et raffiné",
    "Bergamot":    "fraîcheur bergamote",
    "Lemon":       "vivacité du citron",
    "Rose":        "délicatesse de la rose",
    "Jasmine":     "enivrance du jasmin",
    "Patchouli":   "profondeur du patchouli",
    "Tobacco":     "chaleur du tabac blond",
    "Leather":     "force du cuir",
    "Aquatic":     "brise marine",
    "Lavender":    "sérénité lavande",
    "Cardamom":    "épice cardamome",
    "Saffron":     "luxe du safran",
    "Caramel":     "douceur caramel",
    "Coffee":      "intensité café",
    "Incense":     "spiritualité encens",
    "Iris":        "élégance iris",
    "Sea Notes":   "embruns marins",
    "Coconut":     "onctuosité coco",
    "Mint":        "fraîcheur menthe",
  },
};

const IMPRESSION_FEELINGS = {
  ar: {
    firstlook:  "يتذكرك كل من يلتقيك من أول لقاء",
    attractive: "يجذب الأنظار ويترك انطباعاً لا يُنسى",
    elegant:    "يعكس الأناقة والرقي بدون مبالغة",
    confident:  "يمنحك قوة وثقة في كل خطوة",
    fresh_imp:  "يمنحك حضوراً خفيفاً ومريحاً طول اليوم",
    mysterious: "يخلق حولك هالة من الغموض تثير الفضول",
    longlast:   "يبقى معك ساعات طويلة ويترك أثراً بعد رحيلك",
    luxury:     "يمنحك حضوراً ملكياً فاخراً يعكس الثراء والأصالة",
  },
  fr: {
    firstlook:  "mémorable dès la première rencontre",
    attractive: "attire les regards et laisse une impression inoubliable",
    elegant:    "reflète l'élégance et le raffinement sans excès",
    confident:  "vous donne force et assurance à chaque pas",
    fresh_imp:  "une présence légère et agréable toute la journée",
    mysterious: "crée autour de vous une aura de mystère qui intrigue",
    longlast:   "persiste des heures et laisse une trace après votre départ",
    luxury:     "vous confère une présence royale et luxueuse qui reflète raffinement et authenticité",
  },
};

const CHARACTER_BASE = {
  ar: {
    floral:   "رائحة زهرية راقية",
    woody:    "عمق خشبي دافئ",
    fresh:    "انتعاش منعش وخفيف",
    heavy:    "حضور عميق وثقيل",
    oriental: "فخامة شرقية دافئة",
    clean:    "نقاء مسكي ناعم",
  },
  fr: {
    floral:   "sillage floral raffiné",
    woody:    "profondeur boisée et chaude",
    fresh:    "fraîcheur légère et vive",
    heavy:    "présence profonde et intense",
    oriental: "chaleur orientale luxueuse",
    clean:    "pureté musquée et douce",
  },
};

const OCCASION_CONTEXT = {
  ar: {
    daily:   "مثالي للاستعمال اليومي",
    evening: "مثالي للسهرات والمناسبات",
    dates:   "مثالي للأمسيات الخاصة والجاذبية",
    travel:  "مثالي للسفر وكل الأجواء",
    allday:  "مناسب لكل المناسبات",
  },
  fr: {
    daily:   "idéal pour le quotidien",
    evening: "idéal pour les soirées",
    dates:   "idéal pour les soirées intimes",
    travel:  "idéal pour les voyages",
    allday:  "adapté à toutes les occasions",
  },
};

// حساب match percentage
function calcMatchScore(p, ans) {
  const criteria = [];

  // Gender — نعرض القيمة الفعلية مش "الجنس"
  const genderLabel = ans.gender==="women" ? "نسائي" : ans.gender==="men" ? "رجالي" : "للجنسين";
  const genderLabelFr = ans.gender==="women" ? "Femme" : ans.gender==="men" ? "Homme" : "Mixte";
  if ((p.gender||[]).includes(ans.gender)) criteria.push({label_ar:genderLabel, label_fr:genderLabelFr, match:true});
  else if ((p.gender||[]).includes("unisex")) criteria.push({label_ar:"للجنسين", label_fr:"Mixte", match:true});
  else criteria.push({label_ar:genderLabel, label_fr:genderLabelFr, match:false});

  // Character
  const char = mapCharacter(ans.character);
  const charMatch = (p.character||[]).includes(char)||(p.character||[]).includes(ans.character);
  criteria.push({
    label_ar: ans.character==="fresh"?"منعش وحمضي":ans.character==="clean"?"مسكي ونظيف":ans.character==="floral"?"زهري":ans.character==="woody"?"خشبي":ans.character==="oriental"?"شرقي وعميق":ans.character==="sweet"?"حلو ودافئ":"عميق وثقيل",
    label_fr: ans.character,
    match: charMatch
  });

  // Occasion
  const occ = mapOccasion(ans.occasion);
  const occMatch = (p.occasion||[]).includes(occ)||(p.occasion||[]).includes(ans.occasion)||(p.occasion||[]).includes("allday");
  criteria.push({
    label_ar: ans.occasion==="daily"?"يومي":ans.occasion==="evening"?"سهرات":ans.occasion==="travel"?"سفر":"متعدد",
    label_fr: ans.occasion,
    match: occMatch
  });

  // Season
  const season = mapSeason(ans.season);
  const seasonMatch = !season || (p.season||[]).includes(season) || (p.season||[]).includes("allseasons");
  criteria.push({
    label_ar: ans.season==="summer"?"صيف":ans.season==="winter"?"شتاء":ans.season==="spring"?"ربيع":ans.season==="fall"?"خريف":"طول العام",
    label_fr: ans.season||"All seasons",
    match: seasonMatch
  });

  // Longevity
  if (ans.longevity) {
    const lvl  = {light:1,medium:2,strong:3}[ans.longevity]||2;
    const conc = {EDC:1,EDT:2,EDP:3,Parfum:4,Extrait:4}[p.concentration]||2;
    const diff = Math.abs(lvl-(conc-1));
    criteria.push({
      label_ar: ans.longevity==="light"?"ثبات خفيف":ans.longevity==="medium"?"ثبات متوسط":"ثبات قوي",
      label_fr: ans.longevity,
      match: diff<=1
    });
  }

  // Notes match — يفرق بين العطور المتشابهة
  const allNotesC = [...(p.notes?.top||[]),...(p.notes?.middle||[]),...(p.notes?.base||[])];
  const charKeyC  = mapCharacter(ans.character||"heavy");
  const prefsC    = NOTES_PREFS[charKeyC] || [];
  const notesMatchC = allNotesC.filter(n=>prefsC.some(pn=>n.toLowerCase().includes(pn.toLowerCase()))).length;
  if (notesMatchC > 0) {
    criteria.push({
      label_ar: `${notesMatchC} نوتة مطابقة`,
      label_fr: `${notesMatchC} note${notesMatchC>1?"s":""} correspondante${notesMatchC>1?"s":""}`,
      match: true
    });
  } else if (notesMatchC === 0 && allNotesC.length > 0) {
    // ما فيهاش تطابق في النوتات — مش مطابق كامل
    criteria.push({
      label_ar: "نوتات غير مطابقة",
      label_fr: "Notes peu correspondantes",
      match: false
    });
  } else {
    // 0 نوتات غير مطابقة = مطابقة كاملة
    criteria.push({
      label_ar: "مطابقة كاملة لاختياراتك",
      label_fr: "Correspond parfaitement",
      match: true
    });
  }

  // Impression match
  if (ans.impression) {
    const impCharMap = {
      confident:["heavy","woody","oriental"],
      luxury:["heavy","oriental","woody"],
      attractive:["fresh","citrus","clean"],
      elegant:["floral","clean","fresh","woody"],
      fresh_imp:["fresh","clean","citrus"],
      mysterious:["heavy","oriental","woody"],
      longlast:["heavy","oriental"],
      firstlook:["fresh","citrus","floral"],
    };
    const impChars = impCharMap[ans.impression] || [];
    const impMatch = impChars.length === 0 || (p.character||[]).some(c=>impChars.includes(c));
    const impLabels = {
      confident:"قوة وثقة", luxury:"فخامة وثراء", attractive:"جاذبية",
      elegant:"أناقة هادئة", fresh_imp:"حضور خفيف", mysterious:"غموض",
      longlast:"أثر طويل", firstlook:"انطباع أول"
    };
    criteria.push({
      label_ar: impLabels[ans.impression] || ans.impression,
      label_fr: ans.impression,
      match: impMatch
    });
  }

  // ── حساب الـ pct من نفس الـ scoreP weights ──────────────────
  // Gender 25 | Character 25 | Occasion 15 | Season 15 | Longevity 10 | Notes 10
  const MAX_SCORE = 100;
  let weightedScore = 0;

  // Gender (25 pts)
  if ((p.gender||[]).includes(ans.gender)) weightedScore += 25;
  else if ((p.gender||[]).includes("unisex")) weightedScore += 12;

  // Character (25 pts)
  const charKey = mapCharacter(ans.character||"heavy");
  if ((p.character||[]).includes(charKey)||(p.character||[]).includes(ans.character))
    weightedScore += 25;
  else weightedScore += 5;

  // Occasion (15 pts)
  const occKey = mapOccasion(ans.occasion);
  if ((p.occasion||[]).includes(occKey)||(p.occasion||[]).includes(ans.occasion)||(p.occasion||[]).includes("allday"))
    weightedScore += 15;
  else weightedScore += 3;

  // Season (15 pts)
  const seasKey = mapSeason(ans.season);
  if (!seasKey||(p.season||[]).includes(seasKey)) weightedScore += 15;
  else weightedScore += 5;

  // Longevity (10 pts)
  if (ans.longevity) {
    const lvl  = {light:1,medium:2,strong:3}[ans.longevity]||2;
    const conc = {EDC:1,EDT:2,EDP:3,Parfum:4,Extrait:4}[p.concentration]||2;
    const diff = Math.abs(lvl-(conc-1));
    if (diff===0) weightedScore += 10;
    else if (diff===1) weightedScore += 6;
    else weightedScore += 2;
  } else { weightedScore += 8; }

  // Notes (10 pts)
  const allNotes = [...(p.notes?.top||[]),...(p.notes?.middle||[]),...(p.notes?.base||[])];
  const prefs    = NOTES_PREFS[charKey] || [];
  const notesMatch = allNotes.filter(n=>prefs.some(pn=>n.toLowerCase().includes(pn.toLowerCase()))).length;
  weightedScore += Math.min(notesMatch * 2, 10);

  // حساب النسبة من الـ weighted criteria مباشرة
  // ماشي من الـ _pct ديال الـ slot لأنه ما يعكسش المعايير الحقيقية
  const rawPct = Math.round(weightedScore);

  // إلا عندو _pct من الـ slot — استخدمه كـ ceiling فقط
  // يعني ما يقدرش يكون أعلى من الـ slot pct
  // لكن يقدر ينزل إلا المعايير ناقصة
  // الـ pct المعروض = _pct مباشرة من الـ scoring الحقيقي
  const pct = p._pct !== undefined ? p._pct : Math.min(rawPct, 100);

  return { pct, criteria };
}

// A note name matches a key only as a whole word: "Rose" is not "Tuberose", "Rosemary" or "Rosewood",
// "Apple" is not "Pineapple". "Cedar" also covers "Cedarwood".
function noteIs(note, key) {
  const k = String(key).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(^|[^a-z])" + k + (key === "Cedar" ? "(wood)?" : "") + "([^a-z]|$)").test(String(note).toLowerCase());
}
// Arabic names for the notes of each family (NOTES_PREFS), used to say which of the visitor's notes a fragrance has
const NOTE_AR = {
  "Vanilla":"الفانيلا","Amber":"العنبر","Oud":"العود","Musk":"المسك","Sandalwood":"الصندل","Tobacco":"التبغ","Patchouli":"الباتشولي","Incense":"البخور",
  "Bergamot":"البرغموت","Lemon":"الليمون","Citrus":"الحمضيات","Grapefruit":"الجريب فروت","Green Notes":"النوتات الخضراء","Lavender":"اللافندر","Rosemary":"إكليل الجبل","Mint":"النعناع",
  "Peach":"الخوخ","Berry":"التوت","Apple":"التفاح","Raspberry":"التوت الأحمر","Cherry":"الكرز","Pineapple":"الأناناس","Mango":"المانجو","Blackberry":"العليق","Strawberry":"الفراولة","Pear":"الإجاص",
  "Soap":"الصابون","Powder":"البودرة","Aldehyde":"الألدهيدات","Cotton":"القطن","Powdery":"البودرة","Clean":"النظافة",
  "White Musk":"المسك الأبيض","Ambroxan":"الأمبروكسان","Cashmeran":"الكشميران","Woody Notes":"النوتات الخشبية","Musks":"المسك",
  "Rose":"الورد","Jasmine":"الياسمين","Iris":"الأيريس","Violet":"البنفسج","Lily":"الزنبق","Hedione":"الهيديون","Peony":"الفاوانيا","Magnolia":"الماغنوليا",
  "Sea Notes":"النوتات البحرية","Aquatic":"النوتات المائية","Marine":"النوتات البحرية","Ozone":"الأوزون","Water":"النوتات المائية","Calone":"الكالون","Sea Water":"ماء البحر",
  "Saffron":"الزعفران","Resin":"الراتنج","Benzoin":"البنزوين","Frankincense":"اللبان","Myrrh":"المر",
  "Caramel":"الكراميل","Tonka":"التونكا","Honey":"العسل","Sugar":"السكر","Praline":"البرالين","Toffee":"التوفي","Chocolate":"الشوكولاتة","Cacao":"الكاكاو",
  "Cedar":"الأرز","Vetiver":"الفيتيفير","Guaiac Wood":"خشب الغاياك","Agarwood":"العود",
};

function generateWhyChosen(p, ans, slotType="best", lang="ar") {
  const isAr = lang !== "fr";

  // ── استخدم character العطر الحقيقي — مش character الزبون ──
  const pChar    = (p.character||[])[0] || mapCharacter(ans.character || "heavy");
  const char     = mapCharacter(ans.character || "heavy");
  const productOcc = (p.occasion||[])[0] || ans.occasion || "daily";
  const occ      = mapOccasion(productOcc);
  const imp      = ans.impression;

  // نوتات القاعدة والافتتاحية
  const baseNotes = p.notes?.base || [];
  const topNotes  = p.notes?.top  || [];
  const baseFeel  = baseNotes.slice(0,2).map(n=>NOTE_FEELINGS[lang]?.[n]).filter(Boolean);
  const topFeel   = topNotes.slice(0,1).map(n=>NOTE_FEELINGS[lang]?.[n]).filter(Boolean);

  // الوصف الأساسي من character العطر نفسه — مش character الزبون
  const charBase  = CHARACTER_BASE[lang]?.[pChar] || CHARACTER_BASE[lang]?.[char] || "";
  const occCtx    = OCCASION_CONTEXT[lang]?.[occ] || "";

  // الـ impression يُضاف فقط إلا كان منسجم مع character العطر
  const impIsCompatible = (()=>{
    const heavyImps = ["luxury","confident","longlast","firstlook","attractive","mysterious"];
    const freshImps = ["fresh_imp","elegant","firstlook","attractive"];
    const pIsHeavy  = ["heavy","oriental","woody"].includes(pChar);
    const pIsFresh  = ["fresh","clean","citrus"].includes(pChar);
    if (pIsHeavy && heavyImps.includes(imp)) return true;
    if (pIsFresh && freshImps.includes(imp)) return true;
    if (["floral"].includes(pChar) && ["elegant","attractive","firstlook"].includes(imp)) return true;
    return false;
  })();

  const impFeel = impIsCompatible ? (IMPRESSION_FEELINGS[lang]?.[imp] || "") : "";

  // ── SLOT BEST (🥇) — 70% character العطر + 30% سبب الاختيار ──
  if (slotType === "best") {

    // وصف عام حسب character العطر الحقيقي
    // القاعدة الذهبية:
    // Fresh/Fruity/Citrus/Aquatic → انتعاش، حيوية، يومي، نظافة، خفة
    // Oriental/Woody/Heavy/Leather → حضور، فخامة، قوة، سهرات، عمق
    const charDescAr = {
      fresh:    "عطر منعش وخفيف يمنحك إحساساً بالحيوية والنظافة طوال اليوم",
      citrus:   "عطر حمضي ومنعش ينفجر بالانتعاش من أول رشة — خفيف وسهل اللبس",
      fruity:   "عطر فاكهي خفيف يعطي إحساساً بالحيوية والانتعاش في كل الأوقات",
      clean:    "عطر نظيف ومسكي يمنح إحساساً بالنقاء والراحة طوال اليوم",
      aquatic:  "عطر بحري منعش يمنحك إحساساً بالحرية والانتعاش — كنسيم البحر في كل لحظة",
      musky:    "عطر مسكي ناعم وحريري يلازم بشرتك ويترك أثراً هادئاً وراقياً",
      floral:   "عطر زهري راقٍ يجمع الرقة والأناقة بلمسة عصرية",
      woody:    "عطر خشبي دافئ بحضور واضح يعكس الثقة والتميز",
      oriental: "عطر شرقي عميق بحضور قوي يناسب السهرات والمناسبات الخاصة",
      heavy:    "عطر ثقيل وعميق بحضور فاخر يترك أثراً لا يُنسى",
      sweet:    "عطر حلو ودافئ يجمع الأناقة والعمق في مزيج فريد",
      elegant:  "عطر متوازن وراقٍ يجمع الانتعاش والعمق بأسلوب مميز",
      luxury:   "عطر فاخر بحضور ملكي قوي يناسب المناسبات الراقية",
    };
    const charDescFr = {
      fresh:    "Un parfum frais et léger qui procure vitalité et sensation de propreté toute la journée",
      citrus:   "Un parfum hespéridé vif et énergisant — léger et facile à porter",
      fruity:   "Un fruité léger et vivant, idéal pour se sentir frais et dynamique",
      clean:    "Un parfum propre et musqué, sensation de pureté et de confort prolongée",
      aquatic:  "Un parfum marin et frais qui procure une sensation de liberté — comme une brise océane à chaque instant",
      musky:    "Un musqué doux et naturel qui laisse un sillage discret et agréable",
      floral:   "Un floral raffiné alliant douceur moderne et élégance naturelle",
      woody:    "Un boisé chaleureux avec une présence affirmée qui reflète confiance et distinction",
      oriental: "Un oriental profond et enveloppant, idéal pour les soirées et occasions spéciales",
      heavy:    "Un parfum intense et luxueux à la présence forte et inoubliable",
      sweet:    "Un parfum doux et chaleureux alliant profondeur et sophistication",
      elegant:  "Un parfum équilibré et raffiné, entre fraîcheur et profondeur",
      luxury:   "Un parfum de luxe à la présence royale, pour les occasions d'exception",
    };

    if (isAr) {
      // ── 3 طبقات ──────────────────────────────────────────
      // طبقة 1: Personality — DNA ديال العطر من النوتات الحقيقية

      // بناء جملة personality من النوتات المهيمنة
      const buildPersonalityAr = () => {
        if (p.tagline) return p.tagline;

        // النوتات الكلها مرتبة حسب الأهمية
        const allN = [
  ...(p.notes?.base||[]),
  ...(p.notes?.middle||[]),
  ...(p.notes?.top||[]),
].filter(n => {
  const generic = ["musk","white musk","water","alcohol"];
  const pCharFirst = (p.character||[])[0] || "";
  const isFresh = ["fresh","clean","aquatic","fruity","musky","citrus"].includes(pCharFirst);
  const heavyOnlyNotes = isFresh
    ? ["Patchouli","Oud","Leather","Tobacco","Incense","Resin","Cedar","Cedarwood","Amber","Suede","Sandalwood","Vetiver"]
    : [];
  const isHeavyOnly = heavyOnlyNotes.some(h=>n.toLowerCase().includes(h.toLowerCase()));
  return !generic.some(g=>n.toLowerCase().includes(g)) && !isHeavyOnly;
});

        // قاموس تعبيري للنوتات
        const NOTE_EXPR = {
          "Vanilla":     "حلاوة الفانيلا الدافئة",
          "Cacao":       "عمق الكاكاو الغني",
          "Cocoa":       "عمق الكاكاو الغني",
          "Caramel":     "حلاوة الكراميل المذابة",
          "Tonka Bean":  "دفء حبة التونكا الناعمة",
          "Benzoin":     "عمق البنزوين الراتنجي",
          "Incense":     "روحانية البخور الغامضة",
          "Oud":         "أصالة العود العميق",
          "Amber":       "دفء العنبر المخملي",
          "Patchouli":   "عمق الباتشولي الترابي",
          "Sandalwood":  "نعومة خشب الصندل",
          "Leather":     "جرأة الجلد الفاخر",
          "Tobacco":     "دفء التبغ الكلاسيكي",
          "Rose":        "رقة الورد الناعمة",
          "Jasmine":     "أريج الياسمين الزهري",
          "Bergamot":    "انتعاش البرغموت الحمضي",
          "Lemon":       "نضارة الليمون المشرقة",
          "Apple":       "حلاوة التفاح الفاكهية",
          "Raspberry":   "طراوة التوت الحمراء",
          "Cedar":       "نبل خشب الأرز",
          "Musk":        "نقاء المسك الأبيض",
          "Saffron":     "فخامة الزعفران الذهبي",
          "Iris":        "أناقة زهرة الأيريس",
          "Vetiver":     "عمق الفيتيفير الأرضي",
        };

        // ابحث على أول نوتتين معبّرتين
       const NOTE_EXPR_LOCAL = {
          "Vanilla":"حلاوة الفانيلا الدافئة","Cacao":"عمق الكاكاو الغني",
          "Caramel":"حلاوة الكراميل المذابة","Tonka Bean":"دفء حبة التونكا",
          "Benzoin":"عمق البنزوين الراتنجي","Incense":"روحانية البخور الغامضة",
          "Oud":"أصالة العود العميق","Amber":"دفء العنبر المخملي",
          "Patchouli":"عمق الباتشولي الترابي","Sandalwood":"نعومة خشب الصندل",
          "Leather":"جرأة الجلد الفاخر","Tobacco":"دفء التبغ الكلاسيكي",
          "Rose":"رقة الورد الناعمة","Jasmine":"أريج الياسمين الزهري",
          "Bergamot":"انتعاش البرغموت الحمضي","Lemon":"نضارة الليمون المشرقة",
          "Apple":"حلاوة التفاح الفاكهية","Raspberry":"طراوة التوت الحمراء",
          "Cedar":"نبل خشب الأرز","Musk":"نقاء المسك الأبيض",
          "Saffron":"فخامة الزعفران الذهبي","Iris":"أناقة زهرة الأيريس",
          "Vetiver":"عمق الفيتيفير الأرضي","Peach":"حلاوة الخوخ الطازجة",
          "Sea Notes":"نسيم البحر المنعش","Aquatic":"نسيم أكواتيك نظيف",
        };
        const pCharLocal = (p.character||[])[0] || "";
        const isFreshLocal = ["fresh","clean","aquatic","fruity","musky"].includes(pCharLocal);
        const expressive = allN.map(n => {
          const key = Object.keys(NOTE_EXPR_LOCAL).find(k=>noteIs(n, k));
          if (!key) return null;
          if (isFreshLocal && ["Cedar","Amber","Sandalwood","Vetiver","Patchouli","Leather","Tobacco","Incense","Oud"].includes(key)) return null;
          return NOTE_EXPR_LOCAL[key];
        }).filter(Boolean);

        if (expressive.length >= 2) {
          return `${expressive[0]} تلتقي بـ${expressive[1]} — ${charDescAr[pChar] || "عطر مميز بطابع فريد"}`;
        } else if (expressive.length === 1) {
          return `${expressive[0]} تمنح هذا العطر ${charDescAr[pChar] || "طابعاً مميزاً وفريداً"}`;
        }
        // fallback
        return charDescAr[pChar] || charDescAr[char] || charBase || "عطر متوازن ومميز";
      };
      const p1 = buildPersonalityAr();

      // طبقة 2: Why it matches — بالنوتات الحقيقية + الستايل
      const buildWhyAr = () => {
  const pCharFirst2 = (p.character||[])[0] || "";
  const isFresh2 = ["fresh","clean","aquatic","fruity","musky"].includes(pCharFirst2);
  const NOTE_SHORT = {
    "Vanilla":"الفانيلا", "Cacao":"الكاكاو", "Cocoa":"الكاكاو",
    "Tonka Bean":"التونكا", "Caramel":"الكراميل", "Benzoin":"البنزوين",
    "Incense":"البخور", "Oud":"العود", "Amber":"العنبر",
    "Patchouli":"الباتشولي", "Sandalwood":"الصندل", "Leather":"الجلد",
    "Tobacco":"التبغ", "Saffron":"الزعفران", "Rose":"الورد",
    "Jasmine":"الياسمين", "Bergamot":"البرغموت", "Cedar":"الأرز",
    "Musk":"المسك", "Iris":"الأيريس", "Vetiver":"الفيتيفير",
    "Grapefruit":"الجريب فروت", "Peach":"الخوخ", "Apple":"التفاح",
    "Raspberry":"التوت", "Lemon":"الليمون", "Lavender":"اللافندر",
  };
  const allN = [
    ...(p.notes?.top||[]),
    ...(p.notes?.middle||[]),
    ...(p.notes?.base||[]),
  ];

      
      

        // ابحث على 2-3 نوتات مميزة
        const namedNotes = allN.map(n => {
          const NOTE_SHORT_LOCAL = {
  "Vanilla":"الفانيلا","Cacao":"الكاكاو","Tonka Bean":"التونكا","Caramel":"الكراميل",
  "Incense":"البخور","Oud":"العود","Amber":"العنبر","Patchouli":"الباتشولي",
  "Sandalwood":"الصندل","Leather":"الجلد","Tobacco":"التبغ","Saffron":"الزعفران",
  "Rose":"الورد","Jasmine":"الياسمين","Bergamot":"البرغموت","Cedar":"الأرز",
  "Musk":"المسك","Iris":"الأيريس","Vetiver":"الفيتيفير",
  "Grapefruit":"الجريب فروت","Peach":"الخوخ","Apple":"التفاح",
  "Raspberry":"التوت","Lemon":"الليمون","Lavender":"اللافندر",
};
const isFreshLocal = ["fresh","clean","aquatic","fruity","musky"].includes(pChar);
const key = Object.keys(NOTE_SHORT_LOCAL).find(k=>noteIs(n, k));
if (!key) return null;
if (isFreshLocal && ["Cedar","Amber","Sandalwood","Vetiver","Patchouli","Leather","Tobacco","Incense","Oud"].includes(key)) return null;
return NOTE_SHORT_LOCAL[key];
        }).filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
        // notes that belong to the family the visitor chose (NOTES_PREFS): these explain «قريب من ذوقك»
        const prefKeys = NOTES_PREFS[mapCharacter(ans.character)] || [];
        const prefNotes = allN.map(n => {
          const k = prefKeys.find(pk => noteIs(n, pk));
          return k ? (NOTE_AR[k] || null) : null;
        }).filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
        if (prefNotes.length) namedNotes.splice(0, namedNotes.length, ...prefNotes);

        const charLabel = {
          fresh:"الانتعاش والخفة", citrus:"الحمضية والانتعاش",
          fruity:"الحيوية الفاكهية", clean:"النظافة والأناقة",
          floral:"الرقة الزهرية", woody:"العمق الخشبي",
          oriental:"الطابع الشرقي الدافئ", heavy:"الحضور القوي",
          sweet:"الدفء والحلاوة", musky:"النقاء والناعومة",
        }[pChar] || "الطابع المميز";

        if (namedNotes.length >= 2) {
          return `قريب من ذوقك لأنه يجمع بين ${namedNotes.slice(0,-1).join(" و")} و${namedNotes[namedNotes.length-1]} في ${charLabel}`;
        } else if (namedNotes.length === 1) {
          return `قريب من ذوقك لأن ${namedNotes[0]} يمنحه ${charLabel}`;
        }
        return `قريب من ذوقك لأنه يجمع ${charLabel}`;
      };
      const p2 = buildWhyAr();

      // طبقة 3: Use case — المناسبة حسب العطر + ذوق الزبون
      const USE_AR = {
        daily:   "مناسب للاستعمال اليومي في كل الأوقات",
        evening: "مناسب للأمسيات الخاصة والخروجات الليلية",
        dates:   "مناسب للأمسيات الرومانسية والمواعيد الخاصة",
        travel:  "مناسب للسفر وكل المناسبات",
        allday:  "مناسب لجميع المناسبات",
      };

      // إلا العطر allday والزبون يبغي سهرات → نذكر السهرات
      const userWantsEvening = ans.occasion==="evening" || ans.occasion==="dates";
      const getUseCase = () => {
        if (occ === "allday" || occ === "daily") {
          if (userWantsEvening) return "يمكن استعماله في المناسبات الخاصة والسهرات";
        }
        return USE_AR[occ] || USE_AR["allday"];
      };
      const p3 = getUseCase();

      return `${p1}. ${p2}. ${p3}.`;

    } else {
      // طبقة 1
      const p1 = (p.tagline_fr || p.tagline)
        ? (p.tagline_fr || p.tagline)
        : (charDescFr[pChar] || charDescFr[char] || charBase || "Un parfum équilibré");

      // طبقة 2
      const WHY_FR = {
        fresh:    "Proche de vos préférences car il offre la fraîcheur et légèreté recherchées",
        citrus:   "Proche de vos préférences car il allie agrumes et vivacité",
        floral:   "Proche de vos préférences car il allie douceur et élégance florale",
        woody:    "Proche de vos préférences car il allie profondeur boisée et présence",
        oriental: "Proche de vos préférences car il réunit caractère oriental et chaleur sucrée",
        heavy:    "Proche de vos préférences car il offre présence forte et sillage durable",
        sweet:    "Proche de vos préférences car il allie douceur et chaleur enveloppante",
      };
      const p2 = WHY_FR[pChar] || WHY_FR[char] || "";

      // طبقة 3
      const USE_FR = {
        daily:   "Idéal pour un usage quotidien",
        evening: "Idéal pour les soirées et sorties nocturnes",
        dates:   "Idéal pour les soirées romantiques",
        travel:  "Idéal pour voyager et toutes les occasions",
        allday:  "Convient à toutes les occasions",
      };
      const p3 = USE_FR[occ] || USE_FR["allday"];

      return `${p1}. ${p2}. ${p3}.`;
    }
  }

  // ── SLOT MID (🥈) — قريب من ذوقك ولكن...
  if (slotType === "mid") {
    // هل العطر أخف أو أثقل من ذوق الزبون؟
    const userIsHeavy  = ["heavy","oriental","woody"].includes(char);
    const prodIsFresh  = ["fresh","clean","citrus","fruity"].includes(pChar);
    const prodIsHeavy  = ["heavy","oriental","woody"].includes(pChar);
    const userIsFresh  = ["fresh","clean","citrus","fruity"].includes(char);

    if (isAr) {
      if (userIsHeavy && prodIsFresh) {
        // زبون يبغي ثقيل — العطر منعش
        return `يختلف قليلاً عن اختيارك نحو الفخامة الثقيلة — يقدم لك بديلاً أكثر انتعاشاً وحيوية${occCtx ? ` · ${occCtx}` : ""}، مع الحفاظ على لمسة من الأناقة والتميز.`;
      } else if (userIsFresh && prodIsHeavy) {
        // زبون يبغي منعش — العطر ثقيل
        return `أثقل قليلاً من اختيارك المنعش — لكنه يضيف حضوراً وعمقاً أكثر${occCtx ? ` · ${occCtx}` : ""}، مناسب إذا أردت تغيير الأسلوب أحياناً.`;
      } else {
        // نفس العائلة — فرق في النوتات أو الثبات
        const baseDesc = charBase || "عطر مميز";
        const noteHint = baseFeel.length ? ` مع لمسة من ${baseFeel[0]}` : "";
        return `${baseDesc}${noteHint} — قريب من ذوقك مع طابع مختلف${occCtx ? ` · ${occCtx}` : ""}.`;
      }
    } else {
      if (userIsHeavy && prodIsFresh) {
        return `Légèrement différent de votre préférence pour les parfums intenses — offre une alternative plus fraîche et légère${occCtx ? ` · ${occCtx}` : ""}, tout en conservant une touche d'élégance.`;
      } else if (userIsFresh && prodIsHeavy) {
        return `Plus intense que votre choix habituel — mais apporte plus de présence et de profondeur${occCtx ? ` · ${occCtx}` : ""}.`;
      } else {
        const baseDesc = charBase || "parfum distinctif";
        const noteHint = baseFeel.length ? ` avec une touche de ${baseFeel[0]}` : "";
        return `${baseDesc}${noteHint} — proche de vos préférences avec un caractère différent.`;
      }
    }
  }

  // ── SLOT THIRD (🥉) — بديل مختلف يستحق التجربة ──
  if (slotType === "third") {
    const userIsHeavy  = ["heavy","oriental","woody"].includes(char);
    const prodIsFresh  = ["fresh","clean","citrus","fruity"].includes(pChar);
    const userIsFresh  = ["fresh","clean","citrus","fruity"].includes(char);
    const prodIsHeavy  = ["heavy","oriental","woody"].includes(pChar);

    if (isAr) {
      if (userIsHeavy && prodIsFresh) {
        return `بديل أخف وأكثر مرونة من العطور الفاخرة الثقيلة التي تميل إليها — مناسب للاستعمال اليومي وللأجواء الحارة.`;
      } else if (userIsFresh && prodIsHeavy) {
        return `بديل أكثر عمقاً وحضوراً من عطورك المنعشة المعتادة — يستحق التجربة لمن يريد تغيير الأسلوب.`;
      } else {
        const baseDesc = charBase || "عطر مميز";
        return `${baseDesc} — بديل رائع يعبر عن نفس التوجه بطريقة فريدة ومختلفة.`;
      }
    } else {
      if (userIsHeavy && prodIsFresh) {
        return `Une alternative plus légère et flexible aux parfums luxueux intenses — idéale pour le quotidien.`;
      } else if (userIsFresh && prodIsHeavy) {
        return `Une alternative plus profonde et présente que vos fragrances fraîches habituelles — à découvrir.`;
      } else {
        return `${charBase || "Parfum distinctif"} — une belle alternative qui exprime le même univers différemment.`;
      }
    }
  }

  return charBase || "";
}


// ═══════════════════════════════════════════════════════════════
//  SENSORY MAPPING MATRIX — 3 أجزاء ديناميكية
//  Hook (أول رشة) + Emotion (قلب الإحساس) + Trail (الأثر)
// ═══════════════════════════════════════════════════════════════

const SENSORY_MATRIX = {
  ar: {
    Musk: [
      "إحساس فوري بالنظافة والرقي منذ أول رشة...",
      "ينقلك مباشرة لأجواء فندق 5 نجوم هادئ وفخم،",
      "ويترك خلفك أثراً ناعماً يفيض بالنقاء والأناقة الهادئة.",
    ],
    "White Musk": [
      "نقاء المسك الأبيض يلف الحواس بنعومة حريرية...",
      "يمنحك إحساساً بالأناقة الهادئة والنظافة الراقية،",
      "ويترك أثراً ناعماً وخفياً يبقى قريباً من البشرة.",
    ],
    Amber: [
      "دفء مخملي غني يحيط بك من الوهلة الأولى...",
      "يمنحك حضوراً مريحاً ومغرياً يناسب الأمسيات الخاصة،",
      "ليترك في الذاكرة بصمة جذابة لا يمكن نسيانها بسهولة.",
    ],
    Vanilla: [
      "حلاوة دافئة تلف حواسك بلطف منذ البداية...",
      "تمنحك إحساساً بالراحة والدفء في كل مناسبة،",
      "وتترك أثراً حلواً ومميزاً يبقى في الذاكرة.",
    ],
    Oud: [
      "فخامة عميقة وراقية تفرض حضورها بقوة...",
      "تعكس شخصية واثقة ومميزة في كل لقاء،",
      "وتضمن لك حضوراً ساطعاً يبقى حتى بعد مغادرتك.",
    ],
    Leather: [
      "طابع جلدي فاخر بلمسة خشبية دافئة يمنحه شخصية قوية ومميزة...",
      "يعكس جرأة واضحة وحضوراً لا يُنسى في كل مكان،",
      "ويترك بصمة قوية وفاخرة تعكس الثقة والتميز.",
    ],
    Sandalwood: [
      "لمسة خشبية دافئة ومتزنة تلامس الحواس برفق...",
      "توحي بالوقار والثقة العالية والهدوء النفسي،",
      "مثالية لترك انطباع احترافي وراقي في كل محيط.",
    ],
    Cedarwood: [
      "عمق خشبي جاف ونظيف يمنحك ثباتاً فورياً...",
      "يوحي بالاتزان والقوة الهادئة في أي مكان،",
      "ويترك أثراً راقياً يعكس شخصيتك المتزنة.",
    ],
    Bergamot: [
      "انتعاش حمضي منعش ينفجر بنشاط من أول رشة...",
      "يجدد طاقتك ويشعرك بالحرية والانتعاش الدائم،",
      "ويمنح من حولك إحساساً بالطاقة والحيوية المتجددة.",
    ],
    Lemon: [
      "نضارة حمضية باردة تستيقظ الحواس فوراً...",
      "تمنحك إحساساً بالنشاط والصفاء في كل لحظة،",
      "وتترك انطباعاً منعشاً ونظيفاً لا يُنسى.",
    ],
    Rose: [
      "رقة زهرية ناعمة تداعب الحواس برفق...",
      "تمنحك حضوراً أنيقاً ورومانسياً في كل مكان،",
      "وتترك أثراً زهرياً راقياً يعكس ذوقك الفريد.",
    ],
    Jasmine: [
      "أريج الياسمين الغني يملأ الجو بدفء زهري...",
      "يمنحك جاذبية طبيعية وحضوراً رومانسياً آسراً،",
      "ويترك أثراً زهرياً أنيقاً ناعماً يبقى في ذاكرة من حولك.",
    ],
    Patchouli: [
      "عمق ترابي دافئ يضيف طابعاً مميزاً للعطر...",
      "يمنحه شخصية واضحة وحضوراً متوازناً،",
      "ويترك أثراً دافئاً خفياً يزيد من جماله.",
    ],
    Tobacco: [
      "دفء تبغ فاخر يمنحك طابعاً كلاسيكياً راقياً...",
      "يوحي بالثقة والأناقة الكلاسيكية في كل مناسبة،",
      "ويترك بصمة جريئة ومميزة تعكس شخصيتك.",
    ],
    "Sea Notes": [
      "نسيم البحر المنعش يحرر الحواس ويمنح إحساساً فورياً بالحرية...",
      "ينقلك لشواطئ هادئة وأجواء مفتوحة تملأ الروح بالانتعاش،",
      "ويترك أثراً بحرياً نظيفاً يرافقك طوال اليوم.",
    ],
    Saffron: [
      "فخامة الزعفران الذهبي تفتح الحواس بقوة وأصالة...",
      "تمنحك طابعاً شرقياً ملكياً لا يخطئه أحد،",
      "وتترك بصمة ذهبية فاخرة في ذاكرة كل من حولك.",
    ],
    Incense: [
      "روحانية البخور تحيط بك بعمق وأصالة فريدة...",
      "تنقلك لأجواء الفخامة الشرقية الراقية،",
      "وتترك أثراً روحياً عميقاً يبقى طويلاً بعد رحيلك.",
    ],
    Ginger: [
      "توهج حار وحيوي يفتح الحواس بتوازن رائع...",
      "يمنحك شخصية عصرية واثقة تناسب بيئة العمل والخروج،",
      "ويترك حضوراً دافئاً أنيقاً ومتوازناً طوال اليوم.",
    ],
    Sage: [
      "نقاء عشبي أخضر يمنح إحساساً باليقظة والثقة...",
      "يناسب الشخصية العملية الأنيقة التي تقدر التفاصيل،",
      "ويترك أثراً نظيفاً ومميزاً يعكس الاحترافية والأناقة.",
    ],
    Apple: [
      "انتعاش فاكهي شبابي يضخ الطاقة من أول رشة...",
      "يمنحك شخصية حيوية جذابة ومرحة تناسب الخروجات،",
      "ويترك أثراً خفيفاً ومحبباً يجعلك قريباً من الآخرين.",
    ],
    "Pink Pepper": [
      "توابل حارة خفيفة تضيف جرأة لطيفة ومميزة...",
      "توحي بشخصية واثقة وجذابة تترك انطباعاً مختلفاً،",
      "وتترك بصمة فريدة تجمع الجرأة والأناقة بتناغم.",
    ],
    Cardamom: [
      "حرارة الهيل الدافئة تمنح العطر طابعاً توابلياً عصرياً...",
      "يضيف دفئاً بهيجاً يجعل العطر فريداً ولا يُنسى،",
      "ويترك أثراً دافئاً مميزاً يعكس ذوقاً رفيعاً.",
    ],
    Lavender: [
      "هدوء اللافندر الجبلي يلف الحواس بسلام عميق...",
      "يمنحك ثقة هادئة ونظافة راقية في كل الأوقات،",
      "ويترك أثراً منعشاً ومريحاً يحسن المزاج طوال اليوم.",
    ],
    Cedar: [
      "قوة الأرز النظيفة تمنحك ثباتاً وهدوءاً فورياً...",
      "توحي بشخصية متزنة وواثقة من نفسها في كل مكان،",
      "وتترك بصمة خشبية راقية تعكس النضج والأناقة.",
    ],
    Orange: [
      "حمضية برتقالية مشرقة تنفجر بحيوية من أول رشة...",
      "تمنحك نشاطاً فورياً وابتسامة خفية طوال اليوم،",
      "وتترك أثراً منعشاً يعكس شخصيتك المرحة والحيوية.",
    ],
    Raspberry: [
      "حلاوة التوت الأحمر تضيف دفئاً فاكهياً لطيفاً...",
      "تمنح العطر شخصية ناعمة وجذابة ومميزة،",
      "وتترك أثراً حلواً ومريحاً يستحق التكرار.",
    ],
    Peach: [
      "حلاوة الخوخ الطازجة تنفجر بانتعاش فاكهي من أول رشة...",
      "تمنحك إحساساً بالحيوية والمرح في كل الأوقات،",
      "وتترك أثراً فاكهياً خفيفاً ومحبوباً يجعلك قريباً من الآخرين.",
    ],
    Aquatic: [
      "نسيم أكواتيك نظيف يمنح إحساساً بالحرية الفورية...",
      "يذكرك بالهواء الطلق والأجواء المنفتحة المنعشة،",
      "ويترك أثراً بحرياً نظيفاً ومنعشاً طوال اليوم.",
    ],
  },
  fr: {
    Musk: [
      "Une sensation immédiate de propreté et d'élégance dès la première vaporisation...",
      "vous transportant directement dans l'atmosphère d'un hôtel 5 étoiles,",
      "laissant derrière vous un sillage doux empreint de pureté et d'élégance.",
    ],
    "White Musk": [
      "La pureté du musc blanc enveloppe les sens d'une douceur soyeuse...",
      "vous conférant une élégance discrète et une propreté raffinée,",
      "laissant un sillage doux et subtil qui reste proche de la peau.",
    ],
    Amber: [
      "Une chaleur veloutée et généreuse vous enveloppe dès la première note...",
      "vous offrant une présence confortable et envoûtante, parfaite pour les soirées,",
      "laissant dans la mémoire une empreinte séduisante impossible à oublier.",
    ],
    Vanilla: [
      "Une douceur chaude enveloppe vos sens avec délicatesse...",
      "vous procurant un sentiment de confort et de chaleur en toute occasion,",
      "laissant un sillage doux et distinctif qui reste en mémoire.",
    ],
    Oud: [
      "Un luxe oriental authentique s'impose avec noblesse...",
      "reflétant un caractère royal et une personnalité assurée dans chaque rencontre,",
      "garantissant une présence éclatante qui persiste longtemps après votre départ.",
    ],
    Leather: [
      "Un caractère cuiré luxueux avec une touche boisée chaude, une personnalité forte et distinctive...",
      "reflétant une audace affirmée et une présence inoubliable,",
      "laissant une empreinte puissante et raffinée qui reflète confiance et singularité.",
    ],
    Sandalwood: [
      "Une touche boisée chaude et équilibrée effleure les sens avec douceur...",
      "évoquant la dignité, la confiance et la sérénité intérieure,",
      "idéal pour laisser une impression professionnelle et raffinée.",
    ],
    Bergamot: [
      "Une fraîcheur hespéridée explose avec vitalité dès la première vaporisation...",
      "renouvelant votre énergie et vous procurant un sentiment de liberté,",
      "communiquant autour de vous une sensation d'énergie et de vitalité.",
    ],
    Rose: [
      "Une douceur florale délicate caresse les sens avec grâce...",
      "vous offrant une présence élégante et romantique en tout lieu,",
      "laissant un sillage floral raffiné qui reflète votre goût unique.",
    ],
    Jasmine: [
      "Le jasmin riche emplit l'air d'une chaleur florale enveloppante...",
      "vous conférant une séduction naturelle et une présence romantique envoûtante,",
      "laissant un sillage floral luxueux qui reste dans la mémoire de tous.",
    ],
    "Sea Notes": [
      "Une brise marine libère les sens et procure une sensation immédiate de liberté...",
      "vous transportant vers des plages tranquilles et des horizons ouverts,",
      "laissant un sillage marin frais et propre qui vous accompagne toute la journée.",
    ],
    Peach: [
      "La douceur de la pêche fraîche explose en fraîcheur fruitée dès la première vaporisation...",
      "vous procurant une sensation de vitalité et de légèreté enjouée,",
      "laissant un sillage fruité léger et agréable qui rapproche les cœurs.",
    ],
    Aquatic: [
  "Une brise aquatique pure procure une sensation immédiate de liberté...",
  "vous rappelant l'air frais et les espaces ouverts et revitalisants,",
  "laissant un sillage marin propre et frais tout au long de la journée.",
],
  },
};
function generateSensoryDesc(p, lang="ar") {
  const isAr = lang !== "fr";
  const matrix = SENSORY_MATRIX[lang] || SENSORY_MATRIX["ar"];

  // character العطر الحقيقي
  const pChar = (p.character||[])[0] || "fresh";
 const isFreshType = ["fresh","citrus","fruity","clean","musky","aquatic"].includes(pChar);
  const isHeavyType = ["heavy","oriental","woody","leather"].includes(pChar);

  // حسب character العطر — نختار من أين نبدأ
  // Fresh/Fruity: ابدأ من top notes (الانتعاش) ← ماشي base
  // Heavy/Oriental: ابدأ من base notes (العمق)
  const searchOrder = isFreshType
    ? [...(p.notes?.top||[]), ...(p.notes?.middle||[]), ...(p.notes?.base||[])]
    : [...(p.notes?.base||[]), ...(p.notes?.middle||[]), ...(p.notes?.top||[])];

  // نوتات heavy ما تظهرش في وصف عطر fresh
  const heavyNotes = ["Patchouli","Oud","Leather","Tobacco","Incense","Resin","Labdanum","Cedar","Cedarwood","Amber","Suede","Sandalwood"];
  const filteredSearch = isFreshType
    ? searchOrder.filter(n => !heavyNotes.some(h=>n.toLowerCase().includes(h.toLowerCase())))
    : searchOrder;

  // أول نوتة عندها entry في المصفوفة
  let hookNote = null;
  let hookMatch = null;

  for (const note of filteredSearch) {
    if (matrix[note]) { hookNote=note; hookMatch=matrix[note]; break; }
    const key = Object.keys(matrix).find(k=>note.toLowerCase().includes(k.toLowerCase()));
    if (key) { hookNote=key; hookMatch=matrix[key]; break; }
  }

  // إلا ما لقيناش — fallback حسب character
  if (!hookMatch) {
    if (isFreshType) return isAr
      ? "يبدأ بانتعاش حيوي ويترك أثراً لطيفاً ومتوازناً."
      : "Démarre avec une fraîcheur vive et laisse un sillage léger et équilibré.";
    return isAr
      ? "عطر يجمع بين الأناقة والعمق في توازن مثالي."
      : "Un parfum alliant élégance et profondeur en parfaite harmonie.";
  }

  // جمع نوتات إضافية لتغني الوصف
  const topNotes   = p.notes?.top    || [];
  const midNotes   = p.notes?.middle || [];
  const baseNotes  = p.notes?.base   || [];

  // ابحث على نوتة top مختلفة عن الـ hook
  const topFeel = topNotes
    .filter(n => n !== hookNote)
    .map(n => {
      const k = Object.keys(matrix).find(kk=>n.toLowerCase().includes(kk.toLowerCase()));
      return k ? matrix[k][0].replace("...", "") : null;
    })
    .filter(Boolean)[0];

  // ابحث على نوتة middle مختلفة
  const midFeel = midNotes
    .filter(n => n !== hookNote)
    .map(n => {
      const k = Object.keys(matrix).find(kk=>n.toLowerCase().includes(kk.toLowerCase()));
      return k ? matrix[k][1].replace("...", "") : null;
    })
    .filter(Boolean)[0];

  // بناء الوصف — 3 جمل: شخصية العطر + استعمال + إحساس
  const [hook, emotion, trail] = hookMatch;

  // نوتة middle لتغني الوصف
  const midNote = midNotes.filter(n=>n!==hookNote)[0] || "";
  const midKey  = midNote ? Object.keys(matrix).find(k=>midNote.toLowerCase().includes(k.toLowerCase())) : null;
  const midDesc = midKey ? matrix[midKey][1] : "";

  // نوتة top لتحديد الافتتاحية
  const topNote = topNotes.filter(n=>n!==hookNote)[0] || topNotes[0] || "";
  const topKey  = topNote ? Object.keys(matrix).find(k=>topNote.toLowerCase().includes(k.toLowerCase())) : null;
  const topOpen = topKey ? matrix[topKey][0].replace("...","") : "";

  if (isAr) {
    // جملة 1: شخصية العطر الحقيقية (من hook)
    const j1 = hook.replace("...","");
    // جملة 2: استعمال (من middle أو character)
    const j2 = midDesc
      ? midDesc.replace("...","")
      : emotion.replace("...","");
    // جملة 3: الإحساس النهائي (من trail)
    const j3 = trail.replace("...","");
    return `${j1} ${j2} ${j3}`;
  } else {
    const j1 = hook.replace("...","");
    const j2 = midDesc ? midDesc.replace("...","") : emotion.replace("...","");
    const j3 = trail.replace("...","");
    return `${j1} ${j2} ${j3}`;
  }
}

const SLOT_WHY = {
  ar: {
    best:      "الأقرب لذوقك وبصمتك العطرية",
    topSeller: "الأقرب لذوقك والأكثر طلباً",
    sale:      "الأقرب لذوقك وعليه عرض خاص الآن",
    third:     "بديل مميز بنفس ذوقك",
  },
  fr: {
    best:      "Le plus proche de votre goût et personnalité",
    topSeller: "Le plus proche de votre goût et le plus demandé",
    sale:      "Le plus proche de votre goût avec une offre spéciale",
    third:     "Une belle alternative dans votre style",
  },
};


const NOTES_PREFS = {
  heavy:   ["Vanilla","Amber","Oud","Musk","Sandalwood","Tobacco","Patchouli","Incense"],
  fresh:   ["Bergamot","Lemon","Citrus","Grapefruit","Green Notes","Lavender","Rosemary","Mint"],
  fruity:  ["Peach","Berry","Apple","Raspberry","Cherry","Pineapple","Mango","Blackberry","Strawberry","Pear"],
  clean:   ["Soap","Powder","Aldehyde","Cotton","Powdery","Clean"],
  musky:   ["White Musk","Musk","Ambroxan","Cashmeran","Woody Notes","Musks"],
  floral:  ["Rose","Jasmine","Iris","Violet","Lily","Hedione","Peony","Magnolia"],
  aquatic: ["Sea Notes","Aquatic","Marine","Ozone","Water","Calone","Sea Water"],
  oriental:["Oud","Amber","Incense","Saffron","Resin","Benzoin","Frankincense","Myrrh"],
  sweet:   ["Vanilla","Caramel","Tonka","Honey","Sugar","Praline","Toffee","Chocolate","Cacao"],
  woody:   ["Cedar","Sandalwood","Vetiver","Patchouli","Guaiac Wood","Agarwood"],
};
const GIFT_BRANDS = ["KILIAN","ARMANI","LOUIS VUITTON","DIOR","CHANEL","YSL","GUERLAIN","MANCERA"];

const CLEAN_BRANDS = [
  "Narciso Rodriguez","Lancôme","Giorgio Armani","Chanel","Dior",
  "Calvin Klein","Issey Miyake","Hermès","Byredo","Maison Margiela",
];


// Map new character values to old ones for compatibility
// UI character → internal sub-tags
const CHARACTER_SUBTAGS = {
"fresh":    ["fresh", "citrus"],
"clean":    ["clean"],
"musky":    ["musky", "clean"],
"oriental": ["oriental", "heavy"],
"sweet":    ["sweet", "oriental"],
"floral":   ["floral"],
"woody":    ["woody"],
"heavy":    ["heavy", "oriental"],
"aquatic":  ["aquatic", "fresh"],
"fruity":   ["fruity", "fresh"],
};

function mapCharacter(char) {
  const map = { luxury:"heavy" };
  return map[char] || char;
}

// Impression تلقائي من العائلة + المناسبة
function autoImpressions(character, occasion) {
  const chars = character || [];
  const occ   = occasion   || [];
  const has   = (arr, ...vals) => vals.some(v => arr.includes(v));

  // heavy/oriental/woody + evening → luxury فقط للـ heavy الثقيل
  if (has(chars,"heavy") && has(occ,"evening","dates"))
    return ["luxury","elegant","confident"];

  // oriental + evening → attractive + elegant (ماشي luxury تلقائياً)
  if (has(chars,"oriental") && has(occ,"evening","dates"))
    return ["attractive","elegant","confident"];

  // sweet + evening → attractive, luxury
  if (has(chars,"sweet") && has(occ,"evening","dates"))
    return ["attractive","luxury","longlast"];

  // woody + evening → elegant, confident
  if (has(chars,"woody") && has(occ,"evening","dates"))
    return ["elegant","confident","luxury"];

  // oriental/heavy + daily → confident, elegant
  if (has(chars,"heavy","oriental") && has(occ,"daily","allday"))
    return ["confident","elegant","luxury"];

  // woody + daily → confident, elegant
  if (has(chars,"woody") && has(occ,"daily","allday"))
    return ["confident","elegant"];

  // sweet + daily → attractive, longlast
  if (has(chars,"sweet") && has(occ,"daily","allday"))
    return ["attractive","longlast","elegant"];

  // floral + evening/dates → attractive, elegant
  if (has(chars,"floral") && has(occ,"evening","dates"))
    return ["attractive","elegant","firstlook"];

  // floral + daily → elegant, firstlook
  if (has(chars,"floral") && has(occ,"daily","allday"))
    return ["elegant","firstlook","attractive"];

  // fresh + dates → ماشي romantic تلقائياً — attractive فقط
  if (has(chars,"fresh") && has(occ,"dates"))
    return ["attractive","elegant","firstlook"];

  // fresh/citrus + travel → fresh_imp, elegant
  if (has(chars,"fresh","citrus") && has(occ,"travel"))
    return ["fresh_imp","elegant","confident"];

  // clean/musky + daily → elegant, fresh_imp
  if (has(chars,"clean","musky") && has(occ,"daily","allday"))
    return ["elegant","fresh_imp","attractive"];

  // fresh + evening → attractive, elegant
  if (has(chars,"fresh") && has(occ,"evening","dates"))
    return ["attractive","elegant","firstlook"];

  // default
  return ["elegant","confident"];
}

// Check if product character matches user selection (with subtags)
function charMatches(pCharacter, userChar) {
  const subtags = CHARACTER_SUBTAGS[userChar] || [userChar];
  return (pCharacter||[]).some(c => subtags.includes(c));
}

// Map new occasion values
function mapOccasion(occ) {
  const map = { dates:"dates", travel:"daily", allday:"daily" };
  return map[occ] || occ;
}

// Map new season values
function mapSeason(s) {
  return s === "allseasons" ? null : s; // allseasons matches all
}

// Map longevity to concentration score
function longevityScore(longevity, concentration) {
  const lvl = { light:1, medium:2, strong:3 }[longevity] || 2;
  const conc = { EDC:1, EDT:2, EDP:3, Extrait:4 }[concentration] || 2;
  const diff = Math.abs(lvl - (conc-1));
  return diff === 0 ? 2 : diff === 1 ? 1 : 0;
}
const IMPRESSION_MATRIX = {
  confident: {
    heavy:10, oriental:9, woody:9, sweet:6, floral:4, fresh:5, clean:4, aquatic:4, musky:3, fruity:3
  },
  luxury: {
    heavy:10, oriental:10, woody:7, sweet:8, floral:5, fresh:2, clean:2, aquatic:1, musky:6, fruity:2
  },
  attractive: {
    fruity:9, sweet:9, floral:8, woody:8, oriental:8, musky:7, fresh:6, heavy:6, clean:5, aquatic:4
  },
  elegant: {
    floral:10, woody:10, clean:8, musky:8, fresh:7, sweet:6, oriental:6, aquatic:5, fruity:5, heavy:4
  },
  fresh_imp: {
    fresh:10, aquatic:10, clean:9, fruity:8, musky:6, floral:5, woody:3, sweet:2, oriental:1, heavy:1
  },
  firstlook: {
    fresh:9, fruity:8, aquatic:8, floral:8, clean:7, woody:6, sweet:5, oriental:5, heavy:4, musky:4
  },
  mysterious: {
    oriental:10, heavy:10, woody:9, sweet:6, musky:6, floral:4, fruity:2, clean:2, fresh:1, aquatic:1
  },
};
function scoreP(p, ans) {
  // ── sizeType HARD FILTER ──
  // ── OCCASION FLEXIBILITY HARD FILTER ──
  const flex = getFlexibility(p.character);
  const prodOcc = (p.occasion||[])[0] || "allday";
  if (flex === 1) {
    // عطر صارم — فقط Flex=1 كيتحيد
    if (prodOcc === "evening" && (ans.occasion==="daily"||ans.occasion==="travel")) return 0;
    if (prodOcc === "daily" && (ans.occasion==="dates")) return 0;
  }
  // Flex=2,3 — ما يتحيدوش، غير ينقصو نقاط في scoring
  // ── SEASON + OCCASION HARD FILTER ──
  // عطر فيه Oud/Leather في base + زبون اختار صيف/ربيع + يومي → يتحيد
  const isSummerDaily = (ans.season==="summer"||ans.season==="spring") && (ans.occasion==="daily"||ans.occasion==="travel");
  if (isSummerDaily) {
    const baseN = p.notes?.base || [];
    const heavyBase = ["Oud","Leather","Tobacco","Incense","Frankincense"];
    const hasHeavyBase = baseN.some(n=>heavyBase.some(h=>n.toLowerCase().includes(h.toLowerCase())));
    // فقط إلا العطر character ديالو oriental أو heavy — مش كل عطر فيه Oud
    const isHeavyChar = (p.character||[]).some(c=>["oriental","heavy"].includes(c));
    if (hasHeavyBase && isHeavyChar) return 0;
  }
  function getFlexibility(character) {
  const chars = character || [];
  let score = 0;
  
  if (chars.some(c=>["fresh","clean","aquatic"].includes(c))) score += 2;
  if (chars.some(c=>["floral","woody","musky","fruity"].includes(c))) score += 1;
  if (chars.some(c=>["heavy","oriental","sweet"].includes(c))) score -= 2;
  
  if (score >= 2) return 3;
  if (score >= 0) return 2;
  return 1;
}
  // إلا اختار Décante — ما يطلعوش غير عطور sizeType="decant"
  // إلا اختار Full — ما يطلعوش غير عطور sizeType="full"
  const effectiveSizeType = ans.sizeType || CONFIG.DEFAULT_SIZE || null;
  if (effectiveSizeType && !hasType(p, effectiveSizeType)) return 0;

  // ── Store link: the fragrance stays when the store has a purchase within the budget ceiling
  //    (a 3,200 DH bottle can still come as a decant that fits). Ranking is untouched: taste decides.
  if (p.typePrices) {
    const mode = effectiveSizeType || "any";
    const bud = ans.budget && ans.budget !== "any" ? (calcDynamicBudget(mode, "ar", ans.world) || []).find(b => b.v === ans.budget) : null;
    const cap = budgetCap(bud);
    // with a ceiling: only what has a price within it; without one: everything the store sells of this type,
    // including perfumes the merchant has not priced yet
    if (Number.isFinite(cap) ? !bestOffer(p, mode, cap) : !hasType(p, mode)) return 0;
  }
  // ── Budget HARD FILTER — يحذف العطور اللي فوق الميزانية ──
  else if (ans.budget && ans.budget !== "any") {
    // same ranges the visitor was shown (built from the catalogue for this size and fragrance world)
    const sizeType = ans.sizeType || CONFIG.DEFAULT_SIZE || "full";
    const bud = (calcDynamicBudget(sizeType, "ar", ans.world) || []).find(b=>b.v===ans.budget);
    const price = priceFor(p, sizeType);
    if (bud && (price < bud.min || price >= bud.maxEx)) return 0;
  }

  // ── Fragrance world HARD FILTER — "any" (or no answer) means no world filter ──
  if (ans.world && ans.world !== "any" && worldOf(p) !== ans.world) return 0;

  let s = 0;

  // ══════════════════════════════════════════════════════
  // SCORING — أوزان مبنية على أولوية حقيقية
  // Gender 30 | Character 25 | Occasion 20 | Season 15 | Longevity 10
  // ══════════════════════════════════════════════════════

  // ══════════════════════════════════════════════════════
  //  NEW WEIGHTS: Character 40 | Occasion 25 | Gender 15
  //               Impression 10 | Performance 10
  // ══════════════════════════════════════════════════════

  // ══════════════════════════════════════════════════════
  //  WEIGHTS: Family 35 | Occasion 25 | Impression 20
  //           Gender 10 | Season 5 | Notes 5
  // ══════════════════════════════════════════════════════

  // ── GENDER — وزن 10 ──────────────────────────────────
  if ((p.gender||[]).includes(ans.gender)) s += 10;
  else if ((p.gender||[]).includes("unisex")) s += 4; // unisex أقل من gender exact
  else return 0; // جنس خاطئ = يتحذف

  // ── CHARACTER/FAMILY — وزن 35 ──────────────────────────
  const char = mapCharacter(ans.character);
  const charMatch = charMatches(p.character, ans.character);
  if (charMatch) {
    const subtags = CHARACTER_SUBTAGS[ans.character] || [ans.character];
    const exactSubtag = (p.character||[]).filter(c=>subtags.includes(c)).length;
    s += 35 + Math.min(exactSubtag * 3, 6); // max 41
  } else {
    const freshGroup = ["fresh","clean","citrus","musky","fruity"];
    const heavyGroup = ["heavy","oriental","sweet","woody","leather"];
    const userFresh  = freshGroup.includes(ans.character) || freshGroup.includes(char);
    const userHeavy  = heavyGroup.includes(ans.character) || heavyGroup.includes(char);
    const pHeavy     = (p.character||[]).some(c=>heavyGroup.includes(c));
    const pFresh     = (p.character||[]).some(c=>freshGroup.includes(c));
    if ((userFresh && pHeavy) || (userHeavy && pFresh)) s -= 40; // عائلة معاكسة → max score 75%
    else s -= 20; // نفس المجموعة — subtag مختلف
  }

  // ── OCCASION — وزن 25 ────────────────────────────────
  const occ = mapOccasion(ans.occasion);
  const isEveningUser = ans.occasion==="evening" || ans.occasion==="dates";
  const prodIsEveningOnly = (p.occasion||[]).every(o=>o==="evening"||o==="dates");
  const prodIsDailyOnly   = (p.occasion||[]).every(o=>o==="daily");
  const prodIsAllDay      = (p.occasion||[]).includes("allday") || (p.occasion||[]).length > 1;

  if ((p.occasion||[]).includes(occ) || (p.occasion||[]).includes(ans.occasion)) {
    s += 20;
    if (isEveningUser && prodIsEveningOnly) s += 5;
 } else if (isEveningUser && prodIsDailyOnly) {
    // penalty حسب الـ flexibility
    const flexP = getFlexibility(p.character);
    if (flexP === 3) s -= 8;       // منعش/نظيف → penalty خفيف
    else if (flexP === 2) s -= 16; // متوسط
    else s -= 28;                  // heavy/oriental → penalty قوي
  } else if (!isEveningUser && prodIsEveningOnly) {
    // زبون يبغي يومي + عطر سهرات فقط — penalty
    s -= 18;
  } else if (prodIsAllDay) {
    // مناسب لكل المناسبات — نص البونوس
    s += 8;
  } else {
    s -= 3;
  }

  // ── SEASON — وزن 5 ─────────────────────────────────────
  const season = mapSeason(ans.season);
  // Hard filter — عطر شتوي صرف لزبون صيفي → يتحيد
  if (season === "summer" && (p.season||[]).length > 0 && (p.season||[]).every(ss=>ss==="winter"||ss==="fall")) return 0;
  if (season === "winter" && (p.season||[]).length > 0 && (p.season||[]).every(ss=>ss==="summer"||ss==="spring")) return 0;

  if (!season || (p.season||[]).includes(season) || (p.season||[]).includes("allseasons")) s+=5;
  else if ((p.season||[]).every(ss=>ss==="summer"||ss==="spring") &&
           (ans.occasion==="evening"||ans.occasion==="dates")) s -= 8;
  else s+=2;

  // ── LONGEVITY — performance hint صغير فقط ──────────────
  if (ans.longevity) {
    const lvl  = { light:1, medium:2, strong:3 }[ans.longevity] || 2;
    const conc = { EDC:1, EDT:2, EDP:3, Parfum:4, Extrait:4 }[p.concentration] || 2;
    const diff = Math.abs(lvl - (conc-1));
    const isExplicit = ans.impression === "longlast";
    if (diff===0) s += isExplicit ? 15 : 4;
    else if (diff===1) s += isExplicit ? 8 : 2;
    else if (diff===2) s -= isExplicit ? 8 : 2;
    else s -= isExplicit ? 12 : 4;
  } else s += 2;

  // ── IMPRESSION — يعدل الترتيب ضمن نفس الـ character ───
  if (ans.impression) {
    const imp = ans.impression;
    const userChar = ans.character;
    // impression ديال العطر — من الداتا أولاً، من بعد auto mapping
    const pAutoImps = p.impression || autoImpressions(p.character, p.occasion);
    const impBoostFromAuto = pAutoImps.includes(imp) ? 8 : 0;
    s += impBoostFromAuto;
    // «غموض»: no perfume carries it in its data, so it is read from character + evening use
    if (imp==="mysterious" && (p.character||[]).some(c=>["heavy","oriental","woody"].includes(c)) && (p.occasion||[]).some(o=>["evening","dates"].includes(o))) s+=8;
    if (imp==="confident"||imp==="luxury") {
     const userCharIsHeavy = ["heavy","woody","oriental"].includes(userChar);
      if (userCharIsHeavy && (p.character||[]).some(c=>["heavy","woody","oriental"].includes(c))) s+=14;
      const richNotes = ["Oud","Leather","Incense","Saffron","Tobacco","Amber","Resin"];
      const allN = [...(p.notes?.base||[]),...(p.notes?.middle||[])];
      if (userCharIsHeavy && allN.some(n=>richNotes.some(rn=>n.toLowerCase().includes(rn.toLowerCase())))) s+=4;
     if (!userCharIsHeavy && (p.character||[]).some(c=>[char].includes(c))) s+=6;
    }
    if (imp==="longlast") {
      if (p.concentration==="Extrait") s+=16;
      else if (p.concentration==="EDP") s+=10;
      else if (p.concentration==="EDT") s+=4;
      else s-=6;
    }
  }

  // ── TIER 5: NOTES MATCHING + PENALTY ───────────────────
  const prefs = NOTES_PREFS[char]||[];
  const allNotes = [...(p.notes?.top||[]),...(p.notes?.middle||[]),...(p.notes?.base||[])];

  // Bonus — نوتات تطابق العائلة
  const matchCount = allNotes.filter(n=>prefs.some(pn=>n.toLowerCase().includes(pn.toLowerCase()))).length;
  s += Math.min(matchCount*0.5, 2);

  // ── NOTES BONUS/PENALTY ±10 ────────────────────────────
  // إلا الزبون اختار fresh — النوتات الثقيلة كتعارض ذوقه
  const freshAntiNotes  = ["Vanilla","Sandalwood","Tobacco","Leather","Oud","Incense","Amber","Resin","Patchouli","Caramel","Ginger","Spice","Cinnamon","Cardamom","Pepper","Tonka","Honey","Wood"];
  const freshProNotes   = ["Bergamot","Lemon","Citrus","Grapefruit","Sea Notes","Aquatic","Mint","Green Notes","Neroli","Lime","Orange"];
  const heavyProNotes   = ["Oud","Amber","Leather","Tobacco","Incense","Saffron","Resin","Musk","Sandalwood","Patchouli"];
  const floralProNotes  = ["Rose","Jasmine","Iris","Lily","Peony","Violet","Ylang","Magnolia","Gardenia"];

  // Notes scoring حسب الـ subtags
  const userChar = ans.character;
if (userChar === "aquatic") {
  const aquaMatch = allNotes.filter(n=>["Sea Notes","Aquatic","Marine","Ozone","Water","Calone"].some(an=>n.toLowerCase().includes(an.toLowerCase()))).length;
  s += Math.min(aquaMatch * 3, 12);
  const heavyMatch = allNotes.filter(n=>["Oud","Leather","Tobacco","Incense"].some(an=>n.toLowerCase().includes(an.toLowerCase()))).length;
  s -= Math.min(heavyMatch * 4, 16);
}
else if (userChar === "musky") {
  const muskyMatch = allNotes.filter(n=>["White Musk","Musk","Ambroxan","Cashmeran","Musks"].some(an=>n.toLowerCase().includes(an.toLowerCase()))).length;
  s += Math.min(muskyMatch * 3, 12);
  const heavyAnti = ["Oud","Leather","Tobacco","Incense"];
  const heavyMatch = allNotes.filter(n=>heavyAnti.some(an=>n.toLowerCase().includes(an.toLowerCase()))).length;
  s -= Math.min(heavyMatch * 3, 12);
}
else if (userChar === "fresh") {
    // منعش وحمضي → يبحث عن Citrus + Fresh notes
    const citrусMatch = allNotes.filter(n=>freshProNotes.some(fn=>n.toLowerCase().includes(fn.toLowerCase()))).length;
    s += Math.min(citrусMatch * 3, 12);
    const heavyMatch = allNotes.filter(n=>freshAntiNotes.some(an=>n.toLowerCase().includes(an.toLowerCase()))).length;
    s -= Math.min(heavyMatch * 4, 20);
  }
  else if (userChar === "clean") {
    // نظيف ومسكي → يبحث عن Musk + Clean notes
    const cleanNotes = ["Musk","White Musk","Soap","Clean","Powder","Iris","Neroli","Cotton","Aldehyde","Ambroxan","Cashmeran"];
    const cleanMatch = allNotes.filter(n=>cleanNotes.some(cn=>n.toLowerCase().includes(cn.toLowerCase()))).length;
    s += Math.min(cleanMatch * 3, 12);
    // Penalty للنوتات الثقيلة جداً
    const heavyAnti = ["Oud","Leather","Tobacco","Incense"];
    const heavyMatch = allNotes.filter(n=>heavyAnti.some(an=>n.toLowerCase().includes(an.toLowerCase()))).length;
    s -= Math.min(heavyMatch * 3, 12);
    // Penalty للحلاوة الثقيلة — مسكي نظيف ≠ حلو بالفانيلا
    const sweetAnti = ["Vanilla","Caramel","Tonka","Praline","Sugar","Chocolate","Cacao"];
    const sweetMatch = allNotes.filter(n=>sweetAnti.some(sn=>n.toLowerCase().includes(sn.toLowerCase()))).length;
    s -= Math.min(sweetMatch * 4, 16);
  }
  else if (userChar === "oriental") {
    // شرقي وعميق → Oud + Amber + Incense + Resins
    const orientalNotes = ["Oud","Amber","Incense","Saffron","Resins","Benzoin","Frankincense","Myrrh"];
    const orMatch = allNotes.filter(n=>orientalNotes.some(on=>n.toLowerCase().includes(on.toLowerCase()))).length;
    s += Math.min(orMatch * 4, 16);
    // penalty للحلاوة الخفيفة (مش oriental حقيقي)
    const sweetLight = ["Caramel","Sugar","Marshmallow","Praline"];
    const slMatch = allNotes.filter(n=>sweetLight.some(sl=>n.toLowerCase().includes(sl.toLowerCase()))).length;
    s -= Math.min(slMatch * 2, 8);
    // penalty للنوتات المنعشة
    const freshPenalty = ["Citrus","Grapefruit","Aquatic","Sea","Marine"];
    const fpMatch = allNotes.filter(n=>freshPenalty.some(fp=>n.toLowerCase().includes(fp.toLowerCase()))).length;
    s -= Math.min(fpMatch * 3, 9);
  }
  else if (userChar === "sweet") {
    // حلو ودافئ → Vanilla + Caramel + Tonka + Sugar
    const sweetNotes = ["Vanilla","Caramel","Tonka","Honey","Sugar","Praline","Toffee","Chocolate","Marshmallow","Cacao"];
    const sweetMatch = allNotes.filter(n=>sweetNotes.some(sn=>n.toLowerCase().includes(sn.toLowerCase()))).length;
    s += Math.min(sweetMatch * 4, 16);
    // penalty للبخور والعود الثقيل (حلو ≠ شرقي)
    const heavyScentAnti = ["Incense","Frankincense","Myrrh","Oud"];
    const haMatch = allNotes.filter(n=>heavyScentAnti.some(ha=>n.toLowerCase().includes(ha.toLowerCase()))).length;
    s -= Math.min(haMatch * 3, 9);
  }
  else if (userChar === "floral") {
    const floralMatch = allNotes.filter(n=>floralProNotes.some(fn=>n.toLowerCase().includes(fn.toLowerCase()))).length;
    s += Math.min(floralMatch * 3, 12);
  }
    // إلا الزبون اختار floral + صيف/ربيع → penalty للعطور اللي فيها Oud/Oriental ثقيل
  if (userChar === "floral" && (season === "summer" || season === "spring")) {
    const heavyBaseNotes = ["Oud","Leather","Tobacco","Incense","Resin","Patchouli","Benzoin","Amber"];
    const baseNotes = p.notes?.base || [];
    const heavyBaseCount = baseNotes.filter(n=>heavyBaseNotes.some(h=>n.toLowerCase().includes(h.toLowerCase()))).length;
    if (heavyBaseCount >= 2) s -= Math.min(heavyBaseCount * 6, 18);
  }
   
  else if (char === "heavy" || userChar === "heavy") {
    const richMatch = allNotes.filter(n=>heavyProNotes.some(hn=>n.toLowerCase().includes(hn.toLowerCase()))).length;
    s += Math.min(richMatch * 2, 8);
  }

  // Impression bonus على النوتات
  if (ans.impression === "fresh_imp") {
    const freshMatch = allNotes.filter(n=>freshProNotes.some(fn=>n.toLowerCase().includes(fn.toLowerCase()))).length;
    s += Math.min(freshMatch, 4);
  }
  if (ans.impression === "mysterious") {
    const mysteryNotes = ["Oud","Incense","Frankincense","Amber","Patchouli","Leather","Myrrh","Saffron","Labdanum","Resin","Tobacco"];
    const mysteryMatch = allNotes.filter(n=>mysteryNotes.some(mn=>n.toLowerCase().includes(mn.toLowerCase()))).length;
    s += Math.min(mysteryMatch, 4);
  }
  if (ans.impression === "luxury" || ans.impression === "confident") {
    const richMatch = allNotes.filter(n=>heavyProNotes.some(hn=>n.toLowerCase().includes(hn.toLowerCase()))).length;
    s += Math.min(richMatch, 4);
  }
  // clean + سهرات + ماركة راقية → bonus
  if ((ans.character==="clean") && (ans.occasion==="evening"||ans.occasion==="dates")) {
    if (CLEAN_BRANDS.includes(p.brand)) s += 8;
  }
  // ── IMPRESSION — MATRIX SCORING ───────────────────────
  if (ans.impression && ans.impression !== "longlast") {
    const imp = ans.impression;
    const matrix = IMPRESSION_MATRIX[imp] || {};
    const pChars = p.character || [];

    const scores = pChars.map(c => matrix[c] || 0);
    const impScore = scores.length
      ? scores.reduce((a,b)=>a+b,0) / scores.length
      : 0;

    s += Math.round(impScore * 2);
  }

  // longlast يبقى مستقل حسب الـ concentration
  if (ans.impression === "longlast") {
    if (p.concentration==="Extrait") s+=16;
    else if (p.concentration==="EDP") s+=10;
    else if (p.concentration==="EDT") s+=4;
    else s-=6;
  }

  // ── EXACT MATCH BONUS ─────────────────────────────────
  // كل معيار اختاره الزبون بالضبط = bonus إضافي
  // هاد البونوس يفرق بين عطر مطابق لـ 4 معايير وعطر مطابق لـ 2
  let exactMatches = 0;

  // Character exact
  if (charMatch) exactMatches++;

  // Occasion exact
  if ((p.occasion||[]).includes(occ) || (p.occasion||[]).includes(ans.occasion)) exactMatches++;

  // Gender exact (not unisex fallback)
  if ((p.gender||[]).includes(ans.gender)) exactMatches++;

  // Season exact
  const seasonExact = mapSeason(ans.season);
  if (seasonExact && (p.season||[]).includes(seasonExact)) exactMatches++;

  // Impression exact
  const impForBonus = ans.impression;
  const impIsCompatible = impForBonus && (() => {
    const heavyImps = ["luxury","confident","longlast","firstlook","attractive","mysterious"];
    const freshImps = ["fresh_imp","elegant","firstlook","attractive"];
    const pChar_ = (p.character||[])[0] || "";
    if (["heavy","oriental","woody"].includes(pChar_) && heavyImps.includes(impForBonus)) return true;
    if (["fresh","clean","citrus","fruity"].includes(pChar_) && freshImps.includes(impForBonus)) return true;
    if (pChar_==="floral" && ["elegant","attractive","firstlook"].includes(impForBonus)) return true;
    return false;
  })();
  if (impIsCompatible) exactMatches++;

  // +5 لكل معيار إضافي مطابق (فوق الـ 2 الأساسيين)
  if (exactMatches >= 3) s += (exactMatches - 2) * 5;

  // ── BOOSTERS ─────────────────────────────────────────
  if (ans.budget)  s+=1;
  if (ans.isGift && GIFT_BRANDS.includes(p.brand)) {
    s+=2;
    if (ans.impression==="elegant") {
      if ((p.character||[]).some(c=>["woody","fresh","clean"].includes(c))) s+=3;
      if ((p.character||[]).some(c=>["oriental","heavy"].includes(c))) s-=2;
    }
  }
  if (p.boost)     s+=10;
  if (p.topSeller) s+=0.5;
  if (p.onSale)    s+=0.3;

  // ── BRAND + POPULARITY + PRIORITY ───────────────────────
  // finalScore = match*0.75 + brand*0.05 + popularity*0.10 + priority*0.10


  return s;
}

// ═══════════════════════════════════════════════════════════════
//  DYNAMIC PRODUCTS — يجيب من Sheets إلا كان CONFIG.SHEETS_API_URL
// ═══════════════════════════════════════════════════════════════
window.__ffDP__ = window.__ffDP__ || null;
window.__ffLE__ = window.__ffLE__ || null;

async function loadProductsFromSheets() {
  if (!CONFIG.SHEETS_API_URL || !CONFIG.STORE_KEY) {
    window.__ffLE__ = "config_missing";
    return false;
  }
  try {
  const url = `${CONFIG.SHEETS_API_URL}?action=perfumes&store=${encodeURIComponent(window.__FF_CONFIG__?.STORE_ID || window.__FF_CONFIG__?.STORE_NAME || CONFIG.STORE_ID || CONFIG.STORE_NAME)}&key=${encodeURIComponent(CONFIG.STORE_KEY)}`;
    const res  = await fetch(url);
    const data = await res.json();
    if (data.error) {
      window.__ffLE__ = data.error;
      return false;
    }
    if (data.perfumes && data.perfumes.length > 0) {
    window.__ffDP__ = data.perfumes.map(p => ({
  ...p,
  price:    parseFloat(p.price)  || 0,
  boost:    parseFloat(p.boost)  || 0,
  active:   p.active !== false && p.active !== "FALSE",
  sizeType: p.size_type || "full",
  character: (p.character||"").split(",").map(s=>s.trim()).filter(Boolean),
  occasion:  (p.occasion||"").split(",").map(s=>s.trim()).filter(Boolean),
  season:    (p.season||"").split(",").map(s=>s.trim()).filter(Boolean),
  gender:    (p.gender||"").split(",").map(s=>s.trim()).filter(Boolean),
  notes: {
    top:    (p.notes_top||"").split(",").map(s=>s.trim()).filter(Boolean),
    middle: (p.notes_mid||"").split(",").map(s=>s.trim()).filter(Boolean),
    base:   (p.notes_base||"").split(",").map(s=>s.trim()).filter(Boolean),
  },
}));
      return true;
    }
    window.__ffLE__ = "empty_catalog";
    return false;
  } catch(e) {
    window.__ffLE__ = "network_error";
    console.warn("RihaFlow: failed to load perfumes from Sheets.", e);
    return false;
  }
}

function getProducts() {
  return window.__ffDP__ || PRODUCTS;
}

function getLoadError() {
  return window.__ffLE__;
}
function getFlexibility(character) {
  const chars = character || [];
  let score = 0;
  if (chars.some(c=>["fresh","clean","aquatic"].includes(c))) score += 2;
  if (chars.some(c=>["floral","woody","musky","fruity"].includes(c))) score += 1;
  if (chars.some(c=>["heavy","oriental","sweet"].includes(c))) score -= 2;
  if (score >= 2) return 3;
  if (score >= 0) return 2;
  return 1;
}
// ═══════════════════════════════════════════════════════════════
//  3 SMART SLOTS + 2 SIMILAR
// ═══════════════════════════════════════════════════════════════
const CHARACTER_SIMILARITY = {
  fresh:    { clean:9, aquatic:9, fruity:7, musky:6, floral:5, woody:3, sweet:2, oriental:1, heavy:1 },
  clean:    { fresh:9, musky:9, aquatic:7, fruity:6, floral:5, woody:3, sweet:2, oriental:1, heavy:1 },
  aquatic:  { fresh:9, clean:7, fruity:6, musky:5, floral:4, woody:2, sweet:1, oriental:1, heavy:1 },
  fruity:   { fresh:7, clean:6, aquatic:6, floral:7, sweet:7, musky:5, woody:3, oriental:3, heavy:2 },
  musky:    { clean:9, fresh:6, floral:6, woody:5, aquatic:5, fruity:5, sweet:4, oriental:3, heavy:2 },
  floral:   { fruity:7, musky:6, fresh:5, clean:5, sweet:6, woody:5, oriental:4, aquatic:4, heavy:3 },
  woody:    { oriental:9, heavy:8, musky:7, fresh:3, clean:3, floral:5, sweet:4, fruity:3, aquatic:2 },
  oriental: { heavy:9, woody:9, sweet:8, floral:4, musky:3, fresh:1, clean:1, aquatic:1, fruity:3 },
  sweet:    { oriental:8, heavy:7, fruity:7, floral:6, musky:4, woody:4, fresh:2, clean:2, aquatic:1 },
  heavy:    { oriental:9, woody:8, sweet:7, floral:3, musky:2, fresh:1, clean:1, aquatic:1, fruity:2 },
};

const IMPRESSION_SIMILARITY = {
  luxury:    { elegant:8, confident:7, firstlook:5, attractive:4, fresh_imp:2 },
  elegant:   { luxury:8, confident:6, musky:7, firstlook:5, attractive:4, fresh_imp:3 },
  confident: { luxury:7, elegant:6, firstlook:5, attractive:4, longlast:6, fresh_imp:3 },
  attractive:{ firstlook:8, fruity:7, elegant:5, confident:4, fresh_imp:5, luxury:4 },
  firstlook: { attractive:8, fresh_imp:7, elegant:5, confident:5, luxury:5 },
  fresh_imp: { firstlook:7, attractive:5, elegant:3, confident:3, luxury:2 },
  longlast:  { confident:6, luxury:5, elegant:4 },
};

function similarityScore(p1, p2) {
  let score = 0;
  const chars1 = p1.character || [];
  const chars2 = p2.character || [];

  // Character Similarity — 45%
  chars1.forEach(c1 => {
    chars2.forEach(c2 => {
      if (c1 === c2) score += 15;
      else score += (CHARACTER_SIMILARITY[c1]?.[c2] || 0);
    });
  });

  // Impression Similarity — 25%
  const imp1 = autoImpressions(chars1, p1.occasion || []);
  const imp2 = autoImpressions(chars2, p2.occasion || []);
  imp1.forEach(i1 => {
    imp2.forEach(i2 => {
      if (i1 === i2) score += 8;
      else score += (IMPRESSION_SIMILARITY[i1]?.[i2] || 0) * 0.5;
    });
  });

  // Occasion Flexibility — 15%
  const flex1 = getFlexibility(chars1);
  const flex2 = getFlexibility(chars2);
  if (flex1 === flex2) score += 10;
  else if (Math.abs(flex1 - flex2) === 1) score += 5;

  // Season Bonus — 10%
  const seasons1 = p1.season || [];
  const seasons2 = p2.season || [];
  const sharedSeasons = seasons1.filter(s => seasons2.includes(s)).length;
  score += sharedSeasons * 2;
 // Penalty إلا كان نفس البراند + اسم قريب
  if (p1.brand === p2.brand) {
    const name1 = p1.name.split(" ").slice(0,3).join(" ").toLowerCase();
    const name2 = p2.name.split(" ").slice(0,3).join(" ").toLowerCase();
    if (name1 === name2 || name2.includes(name1) || name1.includes(name2)) score -= 50;
  }
  return score;
}
function getResults(ans) {
  const scored = getProducts()
    .filter(p => p.active !== false) // ← حذف العطور غير المتوفرة
    .map(p=>({...p, _s:scoreP(p,ans)}))
    .filter(p=>p._s>=40) // minimum meaningful score
    .sort((a,b)=>b._s-a._s);

  if (!scored.length) return { main:[], similar:[] };

  // ── 3 Slots — أحسن 3 حسب الـ score فقط ──────────
const slot1 = scored[0];
  // Diversity — نتفادى نفس البراند في slot2/3 إلا كان عندنا بدائل
  const slot2 = scored.find(p=>p.id!==slot1.id && p.brand!==slot1.brand)
             || scored.find(p=>p.id!==slot1.id)
             || null;
  const slot3 = scored.find(p=>p.id!==slot1.id && p.id!==slot2?.id && p.brand!==slot1.brand && p.brand!==slot2?.brand)
             || scored.find(p=>p.id!==slot1.id && p.id!==slot2?.id)
             || null;
  // حساب النسبة من الـ _s الحقيقي
  const maxScore = scored[0]?._s || 1;

  // الأول = 100% دائماً
  // الثاني والثالث = نسبة حقيقية من الـ score — مع minimum gap باش ما يكونوش متساويين
  // _pct مباشرة من الـ score — الترتيب يعكس الـ scoring الحقيقي
  const slots   = [slot1, slot2, slot3].filter(Boolean);
  const scores  = slots.map(p => p._s);
  const maxS    = scores[0] || 1;

  // ceilings واقعية — 95% تبقى لعطور استثنائية فقط
  const CEILINGS = [92, 88, 84];
  // الـ max score الممكن نظرياً (كل المعايير مطابقة)
  // Gender 25 + Occasion 20+5 + Character 25+6 + Longevity 15 + Season 10 + Impression 15 + ExactBonus 15 = ~136
  const THEORETICAL_MAX = 100;

  const adjustedPcts = [];
  slots.forEach((p, i) => {
    if (i === 0) {
      // الأول — نسبة حقيقية من الـ theoretical max، ceiling 98%
      const realPct = Math.round(p._s / THEORETICAL_MAX * 100);
      adjustedPcts.push(Math.min(Math.max(realPct, 82), CEILINGS[0]));
      return;
    }
    const prev    = adjustedPcts[i-1];
    const raw     = Math.round(p._s / maxS * adjustedPcts[0]);
    const ceiling = CEILINGS[i] || 75;

    // إلا الفرق في الـ score صغير → max gap 5 نقاط
    const scoreRatio = p._s / maxS;
    const isClose    = scoreRatio >= 0.90;
    const maxGap     = isClose ? 5 : 12;

    const target = Math.min(raw, ceiling, prev - 1);
    adjustedPcts.push(Math.max(prev - maxGap, target));
  });

  const main = [slot1, slot2, slot3].filter(Boolean).map((p,i)=>({
    ...p,
    slotType: i===0 ? "best" : i===1 ? "mid" : "third",
    _pct: adjustedPcts[i],
  })).filter(p => p._pct >= 75); // عرض فقط العطور ≥ 75%

  const mainIds = main.map(p=>p.id);
  const usedIds = new Set(mainIds); // نتتبع كل IDs مستخدمة

  // ── Gender filter helper ─────────────────────────────
  const userGender = ans.gender || "unisex";
  const genderOk = p => {
    const g = p.gender || [];
    if (userGender==="men")   return g.includes("men")   || g.includes("unisex");
    if (userGender==="women") return g.includes("women") || g.includes("unisex");
    return true;
  };

  // ── "قد يعجبك أيضاً" — فلترة للذوق + ترتيب للتجارة ──

  // الفلترة الإجبارية — 3 شروط أساسية
  const userChar    = mapCharacter(ans.character || "heavy");
  const userSeason  = mapSeason(ans.season);
  const freshGroup  = ["fresh","clean","citrus","musky","fruity"];
  const heavyGroup  = ["heavy","oriental","sweet","woody","leather"];
  const floralGroup = ["floral"];

  const getCharGroup = ch => {
    if (freshGroup.includes(ch))  return "fresh";
    if (heavyGroup.includes(ch))  return "heavy";
    if (floralGroup.includes(ch)) return "floral";
    return "other";
  };
  const userCharGroup = getCharGroup(userChar);

  const similarPool = getProducts()
    .filter(p => p.active !== false && !usedIds.has(p.id) && genderOk(p))
    .map(p => ({ ...p, _simScore: similarityScore(slot1, p) }))
    .sort((a,b) => b._simScore - a._simScore);

  const THRESHOLD = 20;
  const aboveThreshold = similarPool.filter(p => p._simScore >= THRESHOLD);
  const finalPool = aboveThreshold.length >= 2
    ? aboveThreshold
    : similarPool;

  const extraPool = finalPool.slice(0, 2).map(p => ({
    ...p,
    extraType: p.boost ? "topSeller" : "similar"
  }));

  // الترتيب — يخدم التجارة داخل حدود الذوق
 
 
  return { main, similar: extraPool };
}

// ═══════════════════════════════════════════════════════════════
//  PERSONAS
// ═══════════════════════════════════════════════════════════════
const PERSONAS = {
  "heavy-evening": {
    ar:"الملكي الفاخر", fr:"Le Royal Somptueux", icon:"🕯️",
    tags:{ ar:["عميق","سهرات","فاخر"],   fr:["Profond","Soirée","Luxe"] },
    desc:"ذوقك يميل للعطور العميقة الراقية التي تجمع بين الخشب الدافئ ولمسة مسكية ثقيلة — شخصية واثقة وتهتم بالتفاصيل.",
    desc_fr:"Votre goût penche vers les fragrances profondes et luxueuses qui mêlent bois chauds et muscs intenses.",
  },
  "heavy-daily": {
    ar:"الجريء الواثق", fr:"L'Audacieux Confiant", icon:"🕯️",
    tags:{ ar:["عميق","يومي","جريء"],    fr:["Profond","Quotidien","Audacieux"] },
    desc:"تحب الرائحة القوية حتى في يومك العادي — شخصية تترك أثراً أينما كنت ولا تمر مرور الكرام.",
    desc_fr:"Vous aimez les parfums forts même au quotidien — une personnalité qui laisse une impression durable.",
  },
  "fresh-daily": {
    ar:"المنعش الحيوي", fr:"Le Frais Dynamique", icon:"🌊",
    tags:{ ar:["منعش","يومي","نشيط"],    fr:["Frais","Quotidien","Dynamique"] },
    desc:"ذوقك يميل للعطور المنعشة النشيطة — انتعاش فوري وطاقة طوال اليوم.",
    desc_fr:"Votre goût va vers les fragrances fraîches et énergiques — fraîcheur immédiate et vitalité.",
  },
  "fresh-elegant": {
    ar:"المنعش الأنيق", fr:"Le Frais Élégant", icon:"✨",
    tags:{ ar:["منعش","أنيق","جاذبية"],  fr:["Frais","Élégant","Charme"] },
    desc:"تميل للعطور المنعشة الراقية التي تمنحك كاريزما طبيعية وحضوراً واثقاً — منعش يلفت الأنظار دون مبالغة.",
    desc_fr:"Votre goût penche vers les fragrances fraîches et raffinées qui dégagent une élégance naturelle et une présence assurée.",
  },
  "fresh-evening": {
    ar:"الراقي الهادئ", fr:"L'Élégant Serein", icon:"🌊",
    tags:{ ar:["منعش","سهرات","راقي"],   fr:["Frais","Soirée","Raffiné"] },
    desc:"تختار المنعشة حتى في السهرات — مختلف ومميز، شخصية هادئة الواثقة بنفسها.",
    desc_fr:"Vous choisissez le frais même en soirée — différent et distinctif, une personnalité calme et confiante.",
  },
  "floral-daily": {
    ar:"الأنيق العصري", ar_male:"الأنيق العصري", ar_female:"الأنيقة العصرية",
    fr:"L'Élégant Moderne", icon:"🌺",
    tags:{ ar:["زهري","يومي","ناعم"],    fr:["Floral","Quotidien","Doux"] },
    desc:"ذوقك يميل للعطور الزهرية الراقية التي تجمع بين الزهور الناعمة ولمسة خشبية مسكية — شخصية واثقة وتهتم بالتفاصيل.",
    desc_male:"تميل للعطور الزهرية الراقية التي تعكس الأناقة الحديثة — زهري منعش وخفيف يناسب كل يوم.",
    desc_female:"تميلين للعطور الزهرية العصرية — ناعمة وأنيقة تعكس شخصيتك الراقية في كل يوم.",
    desc_fr:"Votre goût penche vers les floraux raffinés qui mêlent fleurs douces et touches musquées boisées.",
  },
  "floral-evening": {
    ar:"الحالم الرومانسي", ar_male:"الرومانسي الراقي", ar_female:"الحالمة الرومانسية",
    fr:"Le Rêveur Romantique", icon:"🌺",
    tags:{ ar:["زهري","سهرات","فاخر"],   fr:["Floral","Soirée","Luxe"] },
    desc:"تختار الزهري الفاخر للسهرات — حضور قوي لا يُقاوم يجمع بين الزهور وعمق المسك والعود.",
    desc_male:"تختار الزهري الراقي للسهرات — حضور أنيق وجريء يجمع بين الزهور وعمق العود.",
    desc_female:"تختارين الزهري الرومانسي للسهرات — أنوثة ساحرة وحضور لا يُنسى يسكن الذاكرة.",
    desc_fr:"Vous choisissez le floral luxueux pour les soirées — une présence irrésistible mêlant fleurs et profondeur.",
  },
  "woody-daily": {
    ar:"الجريء الواثق", fr:"L'Audacieux Confiant", icon:"🌲",
    tags:{ ar:["خشبي","يومي","قوي"],    fr:["Boisé","Quotidien","Fort"] },
    desc:"ذوقك يميل للعطور الخشبية الدافئة التي تجمع بين الأرز والصندل — شخصية واثقة وجريئة.",
    desc_fr:"Votre goût penche vers les boisés chauds mêlant cèdre et santal — personnalité assurée et audacieuse.",
  },
  "woody-evening": {
    ar:"الملكي الفاخر", fr:"Le Royal Somptueux", icon:"🌲",
    tags:{ ar:["خشبي","سهرات","فاخر"],  fr:["Boisé","Soirée","Luxe"] },
    desc:"تختار الخشبي العميق للسهرات — عطور تجمع بين الأرز والعود والعنبر في حضور ملكي.",
    desc_fr:"Vous choisissez le boisé profond pour les soirées — oud, cèdre et ambre dans une présence royale.",
  },
  "oriental-daily": {
    ar:"الحلو الراقي", fr:"Le Doux Raffiné", icon:"🍬",
    tags:{ ar:["شرقي","يومي","حلو"],    fr:["Oriental","Quotidien","Doux"] },
    desc:"ذوقك يميل للعطور الشرقية الحلوة التي تجمع بين الفانيليا والعنبر — دافئة ومميزة.",
    desc_fr:"Votre goût va vers les orientaux doux mêlant vanille et ambre — chaleureux et distinctif.",
  },
  "oriental-evening": {
    ar:"الفخم العصري", fr:"Le Luxueux Moderne", icon:"🍬",
    tags:{ ar:["شرقي","سهرات","فاخر"],  fr:["Oriental","Soirée","Luxe"] },
    desc:"تختار الشرقي الفاخر للسهرات — عطور بعمق الأود والعنبر وحلاوة الكراميل.",
    desc_fr:"L'oriental luxueux pour les soirées — oud, ambre et caramel dans une profondeur enveloppante.",
  },
  "clean-daily": {
    ar:"المنعش النظيف", fr:"Le Frais Propre", icon:"🧼",
    tags:{ ar:["مسكي","يومي","نظيف"],   fr:["Musqué","Quotidien","Propre"] },
    desc:"ذوقك يميل للعطور النظيفة المسكية التي تمنح إحساساً بالنظافة والانتعاش طوال اليوم.",
    desc_fr:"Votre goût va vers les muscs propres qui donnent une sensation de fraîcheur et de propreté toute la journée.",
  },
  "clean-evening": {
    ar:"الراقي الهادئ", fr:"L'Élégant Serein", icon:"🧼",
    tags:{ ar:["مسكي","سهرات","راقي"],  fr:["Musqué","Soirée","Raffiné"] },
    desc:"تختار المسكي الراقي للسهرات — عطور ناعمة وعميقة في نفس الوقت.",
    desc_fr:"Le musqué raffiné pour les soirées — doux et profond à la fois.",
  },
  "luxury-daily": {
    ar:"الفاخر اليومي", fr:"Le Luxueux Quotidien", icon:"👑",
    tags:{ ar:["فاخر","يومي","راقي"],   fr:["Luxueux","Quotidien","Raffiné"] },
    desc:"تميل للعطور الفاخرة الراقية حتى في اليومي — شخصية ثرية وواثقة تترك حضوراً مميزاً في كل مكان.",
    desc_fr:"Vous portez le luxe au quotidien — une présence raffinée et assurée en toutes circonstances.",
  },
  "luxury-evening": {
    ar:"الملكي الفاخر", fr:"Le Royal Somptueux", icon:"👑",
    tags:{ ar:["فاخر","سهرات","ملكي"],  fr:["Luxueux","Soirée","Royal"] },
    desc:"تختار الفاخر الملكي للسهرات — عطور العود والبخور والزعفران في حضور لا يُنسى.",
    desc_fr:"Le luxe royal pour les soirées — oud, encens et safran dans une présence inoubliable.",
  },
};

// ═══════════════════════════════════════════════════════════════
//  QUESTIONS
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
//  SVG ICONS — ذهبية واضحة
// ═══════════════════════════════════════════════════════════════
const ICONS = {
  men: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
    </svg>
  ),
  women: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/><path d="M12 14v7M9 18h6"/>
    </svg>
  ),
  unisex: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.5"/><circle cx="15" cy="8" r="3.5"/><path d="M5 20v-2a4 4 0 0 1 8 0v2M11 20v-2a4 4 0 0 1 8 0v2"/>
    </svg>
  ),
  summer: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
    </svg>
  ),
  winter: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07l14.14-14.14"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  fresh: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12c2-4 6-6 10-6s8 2 10 6"/><path d="M2 16c2-2 6-3 10-3s8 1 10 3"/>
      <path d="M6 20c1-1 3-2 6-2s5 1 6 2"/>
    </svg>
  ),
  floral: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2"/>
      <path d="M12 2a4 4 0 0 1 0 8 4 4 0 0 1 0-8zM12 14a4 4 0 0 1 0 8 4 4 0 0 1 0-8zM2 12a4 4 0 0 1 8 0 4 4 0 0 1-8 0zM14 12a4 4 0 0 1 8 0 4 4 0 0 1-8 0z"/>
    </svg>
  ),
  heavy: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6M10 3v2.4a4 4 0 0 1-.8 2.4L7 11v9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-9l-2.2-3.2A4 4 0 0 1 14 5.4V3"/>
      <path d="M7 14h10"/>
    </svg>
  ),
  daily: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3"/>
    </svg>
  ),
  evening: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  ),
  dates: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  ),
  gift: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9"/>
      <path d="M7.5 8A2.5 2.5 0 0 1 12 5.5 2.5 2.5 0 0 1 16.5 8"/>
    </svg>
  ),
  self: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
      <path d="M17 3l2 2-2 2"/>
    </svg>
  ),
  decant: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6M10 3v2.4a4 4 0 0 1-.8 2.4L7 11v9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-9l-2.2-3.2A4 4 0 0 1 14 5.4V3"/>
      <path d="M7 15h10"/>
    </svg>
  ),
  full: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2" width="12" height="20" rx="3"/>
      <path d="M6 8h12M9 2v2M15 2v2"/>
      <circle cx="12" cy="14" r="2"/>
    </svg>
  ),
  luxury: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B2A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
    </svg>
  ),
};

// Visual quiz: questions answered with picture cards (UI only — values unchanged)
const QUIZ_IMG_Q = { gender:"q1", occasion:"q2", season:"q3", character:"q4", impression:"q5" };
// answers whose photo has not been supplied yet: a quiet dark tile with the option's icon stands in
const QUIZ_IMG_PENDING = new Set([]);
const ICON_MAP = {
  men:"men", women:"women", unisex:"unisex",
  summer:"summer", winter:"winter", allseasons:"summer",
  fresh:"fresh", floral:"floral", heavy:"heavy",
  woody:"heavy", oriental:"heavy", clean:"fresh",
  daily:"daily", evening:"evening", dates:"dates",
  travel:"fresh", allday:"daily",
  firstlook:"self", attractive:"evening", elegant:"self",
  confident:"daily", fresh_imp:"fresh", mysterious:"evening", longlast:"heavy",
  light:"fresh", medium:"daily", strong:"heavy",

  decant:"decant", full:"full",
};

const QS_BASE = [
  // Q1 — لمن؟
  { id:"gender", q:"العطر لمن؟", sub:"نبدأ من الأساس",
    opts:[
      {v:"men",   l:"رجل",      i:"👨", d:"عطور رجالية",       ic:"#1E3A5F", bg:"#1a3a6b"},
      {v:"women", l:"امرأة",    i:"👩", d:"عطور نسائية",       ic:"#8B1A4A", bg:"#6b1a45"},
      {v:"unisex",l:"Unisexe",  i:"👥", d:"للجميع",            ic:"#5F4A1E", bg:"#6b4a1a"},
    ] },

  // Q2 — المناسبة
  { id:"occasion", q:"ما هي المناسبة الرئيسية؟", sub:"نختار حسب احتياجك",
    opts:[
      {v:"daily",   l:"العمل / يومي",   i:"🏢", d:"خفيف ومريح طول اليوم",    ic:"#1A3A5F", bg:"#1a2a4f"},
      {v:"evening", l:"السهرات",          i:"🎉", d:"حضور قوي لا يُنسى",        ic:"#4A1A6B", bg:"#3a1a5f"},
      {v:"dates",   l:"الأمسيات الخاصة",         i:"❤️", d:"جذاب ومميز",               ic:"#6B1A1A", bg:"#5f1a1a"},
      {v:"travel",  l:"السفر والخروج",    i:"✈️", d:"منعش ومناسب لكل الأجواء",  ic:"#1A5F3A", bg:"#1a4f2a"},
      {v:"allday",  l:"كل المناسبات",             i:"🎁", d:"متعدد الاستخدامات",        ic:"#5F4A1E", bg:"#4f3a1a"},
    ] },

  // Q3 — الموسم
  { id:"season", q:"في أي موسم ستستعمل العطر أكثر؟", sub:"الموسم يغير كل شيء",
    opts:[
      {v:"summer",  l:"ربيع / صيف",    i:"☀️", d:"منعش وخفيف",         ic:"#7A5C00", bg:"#8B6914"},
      {v:"winter",  l:"خريف / شتاء",   i:"🍂", d:"دافئ وعميق",         ic:"#1A4A6B", bg:"#1a3a5f"},
      {v:"allseasons",l:"طول العام",   i:"🌍", d:"مناسب لكل الفصول",   ic:"#2A5A2A", bg:"#1a4a1a"},
    ] },

  // Q4 — العائلة العطرية
{ id:"character", q:"ما هي العائلة العطرية التي تميل إليها؟", sub:"كل العائلات تناسب الرجال والنساء.",
   opts:[
  {v:"floral",  l:"زهري",              i:"🌸", d:"Rose · Jasmin · Iris",             ic:"#6B1A45", bg:"#5f1a3a"},
  {v:"woody",   l:"خشبي",              i:"🌲", d:"Cedarwood · Sandalwood · Oud",      ic:"#3A2A0A", bg:"#4a3a0a"},
  {v:"fresh",   l:"منعش وحمضي",        i:"🍋", d:"Bergamot · Citrus · Green Notes",   ic:"#0A4A6B", bg:"#0a3a5f"},
  {v:"aquatic", l:"أكواتيك وبحري",     i:"🌊", d:"Sea Notes · Marine · Ozone",        ic:"#0A3A6B", bg:"#0a2a5f"},
  {v:"oriental",l:"شرقي وعميق",        i:"🪔", d:"Oud · Amber · Leather · Tobacco · Spices", ic:"#6B3A00", bg:"#5f2a00"},
  {v:"sweet",   l:"حلو ودافئ",         i:"🍬", d:"Vanilla · Caramel · Tonka · Rum",   ic:"#7A3A00", bg:"#6a2a00"},
  {v:"clean",   l:"نظيف",              i:"🧼", d:"Soap · Powder · Aldehyde",          ic:"#3A3A5F", bg:"#2a2a4f"},
  {v:"musky",   l:"مسكي وناعم",        i:"🤍", d:"White Musk · Ambroxan · Cashmeran", ic:"#4A3A5F", bg:"#3a2a4f"},
  {v:"fruity",  l:"فاكهي وحيوي",       i:"🍑", d:"Peach · Berry · Apple · Mango",     ic:"#7A1A3A", bg:"#6a1030"},
] },

  // Q5 — الانطباع
  { id:"impression", q:"ما هو الانطباع الذي تريد أن تتركه؟", sub:"الإحساس الذي تريد أن يشعر به من حولك",
    opts:[
      {v:"firstlook", l:"يتذكرونك من أول لقاء",      i:"✨", d:"انطباع أول قوي ومميز",            ic:"#5F4A00", bg:"#4f3a00"},
      {v:"attractive",l:"حضور جذاب يلفت الانتباه",  i:"🔥", d:"جاذبية وكاريزما",           ic:"#6B1A00", bg:"#5f1500"},
      {v:"elegant",   l:"أناقة هادئة وراقية",        i:"🤍", d:"تميّز دون صخب",             ic:"#3A3A6B", bg:"#2a2a5f"},
      {v:"confident", l:"قوة وثقة",                  i:"👑", d:"شخصية قوية وحضور واثق",         ic:"#1A3A1A", bg:"#1a4a1a"},
      {v:"mysterious",l:"غموض يثير الفضول",          i:"🌙", d:"حضور آسر يجعل الناس يرغبون في معرفتك أكثر", ic:"#1E1430", bg:"#1a1030"},
      {v:"longlast",  l:"أثر يبقى بعد رحيلك",     i:"🖤", d:"تبقى رائحتك حاضرة حتى بعد مغادرتك", ic:"#3A1A0A", bg:"#4a2a0a"},
      {v:"luxury",    l:"فخامة وثراء",               i:"💎", d:"حضور فاخر وملكي",            ic:"#5F3A00", bg:"#6b4500"},
      {v:"fresh_imp", l:"حضور خفيف ومريح",           i:"🍃", d:"لا يزعج من حولك", ic:"#0A3A5F", bg:"#0a2a4f"},
    ] },

  // Q6 — الثبات
];

const BUDGET_OPTIONS = {
  decant:[
    {v:"any",   l:"الثمن غير مهم",     i:"🌟", d:"كل العطور المناسبة", min:0, max:99999},
    {v:"low",   l:"أقل من 100 درهم",   i:"💚", d:"للتجربة بثمن صغير",    min:0,   max:99},
    {v:"mid",   l:"100 – 300 درهم",    i:"💙", d:"الأكثر مبيعاً",     min:100, max:300},
    {v:"high",  l:"+300 درهم",         i:"💛", d:"نيش وفخامة",        min:301, max:99999},
  ],
  full:[
    {v:"any",   l:"الثمن غير مهم",     i:"🌟", d:"كل العطور المناسبة", min:0, max:99999},
    {v:"low",   l:"أقل من 300 درهم",   i:"💚", d:"قيمة ممتازة",       min:0,   max:299},
    {v:"mid",   l:"300 – 700 درهم",    i:"💙", d:"الأكثر مبيعاً",     min:300, max:700},
    {v:"high",  l:"700 – 1000 درهم",   i:"💛", d:"فخامة راقية",       min:701, max:1000},
    {v:"luxury",l:"+1000 درهم",        i:"💎", d:"نيش بدون حدود",      min:1001,max:99999},
  ],
};

// تقريب الثمن لرقم محسن (100، 200، 300، 500، 700، 1000...)
function roundToNice(n) {
  if (n <= 100)  return Math.ceil(n/10)*10;      // 10، 20، 30...
  if (n <= 500)  return Math.ceil(n/50)*50;      // 50، 100، 150...
  if (n <= 1000) return Math.ceil(n/100)*100;    // 100، 200، 300...
  if (n <= 3000) return Math.ceil(n/200)*200;    // 200، 400، 600...
  return Math.ceil(n/500)*500;                   // 500، 1000، 1500...
}

// حساب نطاقات الميزانية ديناميكياً من الـ PRODUCTS
// ── Fragrance world (designer / niche / ultra_niche / arabian) ──────────────
// Read from each fragrance's own "world" field; anything else counts as not classified ("")
// and is only shown when the visitor has no preference. Nothing is guessed from the brand.
const WORLDS = ["designer", "niche", "ultra_niche", "arabian"];
// purchase type and price: through a store link a fragrance carries the store's cheapest price per type
// (typePrices: { full, decant }, from its sizes); elsewhere its own sizeType and reference price, as before
// st "any" (store link, visitor said «ما مهمش»): any purchase type the store sells
function hasType(p, st) {
  if (p && Array.isArray(p.types)) return st === "any" ? p.types.length > 0 : p.types.includes(st);   // store link: sold, priced or not
  if (p && p.typePrices) return st === "any" ? Object.values(p.typePrices).some(v => v != null) : p.typePrices[st] != null;
  return p && p.sizeType === st;
}
function priceFor(p, st) {
  if (p && p.typePrices) {
    if (st === "any") { const v = Object.values(p.typePrices).filter(x => x != null).map(Number); return v.length ? Math.min(...v) : 0; }
    return Number(p.typePrices[st]) || 0;
  }
  return Number(p && p.price) || 0;
}
// store link: every size this store sells for a fragrance (decants and bottles) with its price
function storeSizes(p) {
  const o = p && Array.isArray(p.stores) ? p.stores[0] : null;
  if (!o) return [];
  if (Array.isArray(o.variants) && o.variants.length) return o.variants.filter(v => Number(v.price) > 0);
  const tp = p.typePrices || {};
  return Object.keys(tp).filter(t => tp[t] != null).map(t => ({ type: t, size: o.size || p.size || "", price: Number(tp[t]) }));
}
// the purchase this visitor would make within the budget ceiling (cap):
// «ما مهمش» → a full bottle if one fits, otherwise a decant; within a type, the biggest size that fits (best value);
// with no ceiling, the cheapest of that type. null = nothing fits (the fragrance is left out).
function bestOffer(p, mode, cap) {
  const all = storeSizes(p), lim = Number.isFinite(cap) ? cap : Infinity;
  const pick = (type) => {
    const fit = all.filter(v => v.type === type && v.price <= lim);
    if (!fit.length) return null;
    return fit.reduce((a, b) => (Number.isFinite(lim) ? b.price > a.price : b.price < a.price) ? b : a);
  };
  if (mode === "full" || mode === "decant") return pick(mode);
  return pick("full") || pick("decant");
}
// the ceiling of the budget answer (store links use ceilings «حتى …»; Infinity = no limit)
function budgetCap(bud) { return !bud ? Infinity : bud.cap != null ? bud.cap : (Number.isFinite(bud.maxEx) ? bud.maxEx - 1 : Infinity); }
function worldOf(p) {
  const w = String((p && p.world) || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  return WORLDS.includes(w) ? w : "";
}
const WORLD_LABELS = {
  ar: { designer:["Designer","🖤","ماركات الموضة الكبيرة"], niche:["Niche","✨","دور عطور متخصصة"],
        ultra_niche:["Ultra-Niche","🖤","إصدارات نادرة ومحدودة"], arabian:["Arabian","🌙","دور العطور العربية"],
        any:["ليس لدي تفضيل","🤍","كل الأنواع"] },
  fr: { designer:["Designer","🖤","Les grandes maisons de mode"], niche:["Niche","✨","Maisons de parfum spécialisées"],
        ultra_niche:["Ultra-Niche","🖤","Créations rares et limitées"], arabian:["Arabian","🌙","Maisons de parfum arabes"],
        any:["Pas de préférence","🤍","Tous les univers"] },
};
// world question: only the worlds that have at least one active fragrance right now
// (a world with none, e.g. Ultra-Niche today, appears on its own once one is added).
// Skipped entirely when the catalogue has fewer than two classified worlds (e.g. a partner sheet without the column).
function buildWorldQ(sizeType, lang="ar") {
  const L = WORLD_LABELS[lang === "fr" ? "fr" : "ar"];
  const live = getProducts().filter(p => p.active !== false && hasType(p, sizeType));
  const present = WORLDS.filter(w => live.some(p => worldOf(p) === w));
  if (present.length < 2) return null;
  const opt = (w) => ({ v:w, l:L[w][0], i:L[w][1], d:L[w][2] });
  return {
    id: "world",
    q:   lang === "fr" ? "Quel univers de parfums vous attire le plus ?" : "ما نوع العطور التي تجذبك أكثر؟",
    sub: lang === "fr" ? "Le budget s'adapte à votre choix" : "تتغيّر الميزانية حسب اختيارك",
    opts: [...present.map(opt), opt("any")],
  };
}

// round to a figure people read easily (nearest, not up, so a cut stays inside the real prices)
function roundNear(n) {
  const step = n < 100 ? 10 : n < 500 ? 50 : n < 1000 ? 100 : n < 3000 ? 100 : 500;
  return Math.max(step, Math.round(n / step) * step);
}
const _budgetCache = new WeakMap();
// Budget options built from the fragrances that are active, have a valid price and belong to the chosen world.
// 2 to 4 ranges cut at the price quantiles, so each range holds real fragrances; fewer fragrances → fewer ranges.
// Returns null when prices are too close to split (the question is then skipped).
function calcDynamicBudget(sizeType, lang="ar", world) {
  const isAr = lang !== "fr";
  const products = getProducts();
  const key = [sizeType, lang, world || "any"].join("|");
  let cache = _budgetCache.get(products);
  if (!cache) { cache = new Map(); _budgetCache.set(products, cache); }
  if (cache.has(key)) return cache.get(key);

  const pool = products.filter(p => p.active !== false && hasType(p, sizeType) && (!world || world === "any" || worldOf(p) === world));
  const prices = pool.map(p => priceFor(p, sizeType)).filter(v => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
  const anyOpt = { v:"any", l: isAr ? "الثمن غير مهم" : "Prix libre", i:"🌟", d: isAr ? "كل العطور المناسبة" : "Tous les parfums", min:0, maxEx:Infinity };
  // store link: ceilings «حتى …» (what the visitor is ready to pay at most); «ما مهمش» uses fixed, easy figures
  const inStore = typeof window !== "undefined" && !!window.__FF_STORE__;
  const capOpts = (caps) => {
    const cur = isAr ? "درهم" : "Dh", ICO = ["💚", "💙", "💛", "💎"];
    const opts = caps.map((c, j) => {
      const nb = pool.filter(p => bestOffer(p, sizeType, c)).length;
      return { v: "c" + c, l: isAr ? `إلى ${c} ${cur}` : `Jusqu'à ${c} ${cur}`, i: ICO[j] || "💎", d: isAr ? `${nb} ${nb === 1 ? "عطر" : "عطور"}` : `${nb} parfum${nb > 1 ? "s" : ""}`, min: 0, maxEx: c + 1, cap: c, nb };
    }).filter(o => o.nb > 0);
    return [{ ...anyOpt, l: isAr ? "بدون حد" : "Sans limite", d: isAr ? "كل العطور المناسبة" : "Tous les parfums" }, ...opts];
  };
  if (inStore && sizeType === "any") {
    const out = prices.length ? capOpts([200, 500, 1000]) : null;
    cache.set(key, out); return out;
  }
  let out;
  if (!prices.length) {
    // no usable price in this world: no invented ranges, the visitor continues without a budget filter
    out = [{ ...anyOpt, l: isAr ? "أكمل بدون ميزانية" : "Continuer sans budget",
             d: isAr ? "لا توجد أثمنة كافية لهذه الفئة بعد" : "Pas encore assez de prix pour cette catégorie" }];
  } else if (prices[prices.length - 1] - prices[0] < 50) {
    out = null; // all prices practically the same → nothing to choose
  } else {
    const n = prices.length;
    const count = (lo, hi) => prices.filter(v => v >= lo && v < hi).length;
    let cuts = null;
    for (let k = n >= 12 ? 4 : n >= 6 ? 3 : 2; k >= 2 && !cuts; k--) {
      const c = [];
      for (let i = 1; i < k; i++) {
        const v = roundNear(prices[Math.floor(i * n / k)]);
        if (v > prices[0] && v <= prices[n - 1] && (!c.length || v > c[c.length - 1])) c.push(v);
      }
      const edges = [0, ...c, Infinity];
      if (c.length === k - 1 && edges.slice(1).every((hi, j) => count(edges[j], hi) > 0)) cuts = c;
    }
    if (!cuts) out = null;
    else if (inStore) out = capOpts(cuts);
    else {
      const KEYS = [["low","high"], ["low","mid","high"], ["low","mid","high","luxury"]][cuts.length - 1];
      const ICO = { low:"💚", mid:"💙", high:"💛", luxury:"💎" };
      const edges = [0, ...cuts, Infinity];
      const cur = isAr ? "درهم" : "Dh";
      out = [anyOpt, ...KEYS.map((v, j) => {
        const lo = edges[j], hi = edges[j + 1], nb = count(lo, hi);
        const l = j === 0 ? (isAr ? `أقل من ${hi} ${cur}` : `Moins de ${hi} ${cur}`)
                : hi === Infinity ? (isAr ? `${lo} ${cur} وأكثر` : `${lo} ${cur} et plus`)
                : `${lo} – ${hi} ${cur}`;
        return { v, l, i: ICO[v], d: isAr ? `${nb} ${nb === 1 ? "عطر" : "عطور"}` : `${nb} parfum${nb > 1 ? "s" : ""}`, min: lo, maxEx: hi };
      })];
    }
  }
  cache.set(key, out);
  return out;
}

function buildQS(sizeType, lang="ar", world) {
  const hasDecant = CONFIG.HAS_DECANT !== false;
  const hasFull   = CONFIG.HAS_FULL   !== false;
  const base      = (lang==="fr" ? QS_FR : QS_BASE)
                    .filter(q => q.id !== "gender" || CONFIG.STORE_SELLS === "all");

  // sizeType الفعلي — من الـ toggle أو الـ CONFIG
  const effectiveSizeType = !hasDecant ? "full"
                          : !hasFull   ? "decant"
                          : (sizeType || CONFIG.DEFAULT_SIZE || "full");

  // سؤال العالم العطري — قبل الميزانية، غير إلا كانو عطور مصنفة ف الكاتالوج
  const worldQ = buildWorldQ(effectiveSizeType, lang);
  const pre = worldQ ? [...base, worldQ] : [...base];

  // store link that sells both: ask "bottle or decant?" as its own question, right before the budget
  // (the budget ranges and the engine then use this store's cheapest price of the chosen type)
  const askType = !!(typeof window !== "undefined" && window.__FF_STORE__) && hasDecant && hasFull;
  if (askType) pre.push({
    id: "sizeType",
    q:   lang === "fr" ? "Vous cherchez plutôt…" : "ماذا تريد أن تشتري؟",
    sub: lang === "fr" ? "On choisit le meilleur format dans votre budget" : "نختار لك أفضل صيغة ضمن ميزانيتك",
    opts: lang === "fr"
      ? [{ v:"any", l:"Peu importe, le parfum qui me va", i:"✨", d:"Flacon ou décante, selon votre budget" },
         { v:"full", l:"Flacon complet", i:"🧴", d:"La bouteille entière" }, { v:"decant", l:"Décante", i:"🧪", d:"Un petit format (3 – 20 ml) pour essayer" }]
      : [{ v:"any", l:"لا يهم، أريد العطر الذي يناسبني", i:"✨", d:"قنينة أو ديكونط، حسب ميزانيتك" },
         { v:"full", l:"قنينة كاملة", i:"🧴", d:"القارورة كاملة" }, { v:"decant", l:"ديكونط", i:"🧪", d:"حجم صغير (3 – 20 ml) للتجربة" }],
  });

  // سؤال الميزانية — يمكن تحييده من CONFIG
  if (CONFIG.HAS_BUDGET_QUESTION === false) return pre;

  // نطاقات ديناميكية من الـ PRODUCTS، حسب العالم العطري المختار
  const dynamicOpts = calcDynamicBudget(effectiveSizeType, lang, worldQ ? world : "any");
  if (!dynamicOpts) return pre; // إلا الأثمان متقاربة → ما يبانش السؤال

  const budgetQ = {
    id:       "budget",
    q:        (typeof window !== "undefined" && window.__FF_STORE__) ? (lang==="fr" ? "Votre budget maximum ?" : "ما هي ميزانيتك القصوى؟") : (lang==="fr" ? "Votre budget ?" : "ما هي ميزانيتك؟"),
    sub:      lang==="fr" ? "On adapte les prix selon votre choix" : "نعدّل الأثمنة حسب اختيارك",
    sizeType: effectiveSizeType,
    hasToggle: hasDecant && hasFull && !askType,   // no switch when the type was just asked as its own question
    opts:     dynamicOpts,
  };

  return [...pre, budgetQ];
}




// ═══════════════════════════════════════════════════════════════
//  SLOT BADGE CONFIG
// ═══════════════════════════════════════════════════════════════
function getSlotConfig(lang) {
  const isAr = lang !== "fr";
  return {
    best:  { medal:"🥇", why: isAr ? "لماذا اخترناه لك؟"      : "Pourquoi ce choix ?" },
    mid:   { medal:"🥈", why: isAr ? "لماذا قد يعجبك؟"        : "Pourquoi il pourrait vous plaire ?" },
    third: { medal:"🥉", why: isAr ? "بديل مميز لنفس الذوق"   : "Une belle alternative" },
  };
}

// Context badge per occasion
function getOccasionBadge(productOccasion, lang, userOccasion) {
  const isAr = lang !== "fr";

  // إلا العطر يناسب مناسبة الزبون بالضبط — يبان badge مخصص
  if (userOccasion === "dates" && (productOccasion === "evening" || productOccasion === "dates")) {
    return isAr ? "❤️ مثالي للأمسيات الخاصة والرومانسية" : "❤️ Parfait pour les soirées intimes";
  }
  if (userOccasion === "dates" && productOccasion === "daily") {
    return isAr ? "💫 يناسب الأمسيات الخاصة العادية أيضاً" : "💫 Convient aussi pour les soirées intimes";
  }
  if (userOccasion === "evening" && productOccasion === "evening") {
    return isAr ? "🌙 مثالي للسهرات والمناسبات" : "🌙 Idéal pour les soirées";
  }
  if (userOccasion === "evening" && productOccasion === "daily") {
    return isAr ? "💫 يمكن استعماله في السهرات الخاصة" : "💫 Utilisable en soirée également";
  }
  if (userOccasion === "travel") {
    return isAr ? "✈️ مثالي للسفر وكل الأجواء" : "✈️ Idéal pour les voyages";
  }

  // Badge حسب مناسبة العطر الحقيقية
  const map = {
    daily:   isAr ? "💼 مثالي للاستعمال اليومي"       : "💼 Idéal pour le quotidien",
    evening: isAr ? "🌙 مثالي للسهرات والمناسبات"     : "🌙 Idéal pour les soirées",
    dates:   isAr ? "❤️ مثالي للأمسيات الخاصة"               : "❤️ Idéal pour les soirées intimes",
    travel:  isAr ? "✈️ مثالي للسفر"                  : "✈️ Idéal pour les voyages",
    allday:  isAr ? "✨ مناسب لكل المناسبات"           : "✨ Adapté à toutes occasions",
  };
  return map[productOccasion] || (isAr ? "✨ مناسب لذوقك" : "✨ Adapté à votre goût");
}

// ═══════════════════════════════════════════════════════════════
//  WA LINK
// ═══════════════════════════════════════════════════════════════
function waLink(p) {
  const storeName = window.__FF_CONFIG__?.STORE_NAME || "المتجر";
  const waNumber = window.__FF_CONFIG__?.WHATSAPP || "212600000000";
  const msg = `السلام عليكم 👋\nجرّبت RihaFlow في ${storeName} واختار لي:\n\n✦ *${p.name}* ${p.size}\n💰 ${p.price} درهم\n🌿 ${(p.notes?.base||[]).join("، ")}\n\n🔗 ${p.url}\n\nأريد طلبه 🙏`;
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
}

// ═══════════════════════════════════════════════════════════════
//  NOTES DISPLAY
// ═══════════════════════════════════════════════════════════════
function getNOTE_LAYERS(lang) {
  const t = TRANSLATIONS[lang||"ar"];
  return [
    { key:"top",    icon:"🍋", label:t.note_top,  color:"rgba(251,191,36,0.8)"   },
    { key:"middle", icon:"🌸", label:t.note_mid,  color:"rgba(244,114,182,0.8)"  },
    { key:"base",   icon:"🪵", label:t.note_base, color:"rgba(91,42,134,0.8)"  },
  ];
}

function NotesDisplay({ notes, matchedNotes=[], lang="ar" }) {
  const [exp, setExp] = useState(false);
  const NOTE_LAYERS = getNOTE_LAYERS(lang);
  const t = TRANSLATIONS[lang||"ar"];
  if (!notes) return null;
  return (
    <div style={{ marginBottom:8 }}>
      <button onClick={()=>setExp(e=>!e)} style={{
        display:"flex", alignItems:"center", gap:5,
        background:"transparent", border:"none",
        color:"rgba(91,42,134,0.75)", fontSize:10,
        cursor:"pointer", fontFamily:"inherit", padding:0, marginBottom:exp?7:0,
      }}>
        <span style={{ fontSize:8, display:"inline-block",
          transform:exp?"rotate(90deg)":"none", transition:"transform .2s" }}>▶</span>
        {exp ? t.hideNotes : t.showNotes}
      </button>
      {exp && (
        <div style={{ animation:"fade .2s ease" }}>
          {NOTE_LAYERS.map(layer => {
            const ns = notes[layer.key]||[];
            if (!ns.length) return null;
            return (
              <div key={layer.key} style={{ display:"flex", alignItems:"flex-start", gap:7, marginBottom:5 }}>
                <span style={{ fontSize:12, width:22, textAlign:"center", flexShrink:0, marginTop:1 }}>{layer.icon}</span>
                <div style={{ flex:1 }}>
                  <span style={{ fontSize:9, fontWeight:700, color:layer.color, marginLeft:4 }}>{layer.label}:</span>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginTop:2 }}>
                    {ns.map(n => {
                      const hit = matchedNotes.some(m=>m.toLowerCase()===n.toLowerCase());
                      return (
                        <span key={n} style={{
                          fontSize:9,
                          color: hit ? "#5B2A86" : "rgba(33,31,35,0.5)",
                          background: hit ? "rgba(91,42,134,0.1)" : "rgba(33,31,35,0.04)",
                          border:`1px solid ${hit?"rgba(91,42,134,0.25)":"rgba(33,31,35,0.06)"}`,
                          padding:"1px 6px", borderRadius:99, fontWeight:hit?700:400,
                        }}>{hit&&"✦ "}{n}</span>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  PRODUCT CARD
// ═══════════════════════════════════════════════════════════════
function PCard({ p, ans, isSmall=false, lang="ar" }) {
  const [hov, setHov] = useState(false);
  const sprays = calcSprays(p.concentration, p.character?.[0], p.season?.[0], lang);
  const SLOT_CONFIG = getSlotConfig(lang);
  const slotCfg = p.slotType ? SLOT_CONFIG[p.slotType] : null;
  const matchedNotes = (NOTES_PREFS[ans.character]||[]);
  if (isSmall) {
    return (
      <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
        style={{
          background:"rgba(33,31,35,0.02)",
          border:`1px solid ${hov?"rgba(91,42,134,0.25)":"rgba(33,31,35,0.08)"}`,
          borderRadius:12, overflow:"hidden",
          transition:"all .2s", transform:hov?"translateY(-2px)":"none",
          flex:1,
        }}>
        <div style={{ display:"flex", gap:0 }}>
          <div style={{ width:70, flexShrink:0, position:"relative" }}>
            <img src={p.image} alt={p.name}
              style={{ width:"100%", height:"100%", objectFit:"cover", display:"block", minHeight:110 }}
              onError={e=>e.target.style.display="none"}/>
            <div style={{ position:"absolute", inset:0,
              background:"linear-gradient(to right,transparent 30%,rgba(255,255,255,0.92))" }}/>
          </div>
          <div style={{ padding:"10px 10px 8px 8px", flex:1 }}>
            {p.extraType && (
          <div style={{ marginBottom:4 }}>
            <span style={{ fontSize:8, fontWeight:800, padding:"1px 6px", borderRadius:99,
              background: p.extraType==="topSeller" ? "linear-gradient(135deg,#7C3AED,#5B21B6)"
                        : p.extraType==="sale"       ? "linear-gradient(135deg,#DC2626,#991B1B)"
                        : "rgba(91,42,134,0.15)",
              color: p.extraType==="similar" ? "#5B2A86" : "#fff"
            }}>
              {p.extraType==="topSeller" ? (lang==="fr"?"⭐ Best-seller":"⭐ الأكثر مبيعاً")
              : p.extraType==="sale"      ? (lang==="fr"?"🔥 Promo":"🔥 عليه عرض")
              : (lang==="fr"?"🔀 Similaire":"🔀 مشابه")}
            </span>
          </div>
        )}
        <div style={{ fontSize:8, color:"#5B2A86", letterSpacing:1, marginBottom:2 }}>{p.brand}</div>
            <div style={{ fontSize:12, fontWeight:800, color:"#211F23", marginBottom:4, lineHeight:1.2 }}>{p.name}</div>
            <div style={{ fontSize:11, fontWeight:900, color:"#5B2A86", marginBottom:4 }}>
              {p.price} <span style={{ fontSize:9 }}>د.م</span>
            </div>
            <div style={{ fontSize:9, color:"rgba(91,42,134,0.65)" }}>{sprays.icon} {sprays.text}</div>
          </div>
        </div>
        <div style={{ padding:"0 8px 8px", display:"flex", gap:5 }}>
         <a href={p.url || undefined} target="_blank" rel="noopener noreferrer"
  onClick={()=>window.track && window.track("buy_click",{perfume:p.name,price:p.price})}
  style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center",
    background:`linear-gradient(135deg,${"#5B2A86"},${"#3B185B"})`,
    color:"#FFFFFF", textDecoration:"none", borderRadius:7,
              padding:"7px 0", fontSize:10, fontWeight:800, fontFamily:"inherit" }}>
            <span style={{display:"flex",alignItems:"center",gap:4}}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {CONFIG.MARKETPLACE ? (p.url ? (lang==="fr" ? "Voir chez " : "متوفر عند ") + (p.store || (lang==="fr" ? "le magasin" : "المحل")) : (lang==="fr" ? "Bientôt chez nos partenaires" : "قريباً عند المحلات الشريكة")) : (TRANSLATIONS[lang||"ar"]).buyBtn}
            </span>
          </a>
        <a href={waLink(p)} target="_blank" rel="noopener noreferrer"
  onClick={()=>window.track && window.track("whatsapp_click",{perfume:p.name})}
  style={{ display: CONFIG.MARKETPLACE ? "none" : "flex", alignItems:"center", justifyContent:"center",
    border:"1px solid rgba(37,211,102,0.3)", color:"rgba(37,211,102,0.8)",
    textDecoration:"none", borderRadius:7, padding:"7px 8px",
              fontSize:10, fontWeight:700, fontFamily:"inherit" }}>
            WA
          </a>
        </div>
      </div>
    );
  }

  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        background: "#FFFFFF",
        border: p.slotType==="best" ? "2px solid #5B2A86" : `1px solid ${hov?"rgba(91,42,134,0.35)":"rgba(33,31,35,0.12)"}`,
        boxShadow: p.slotType==="best" ? "0 12px 32px rgba(59,24,91,0.12)" : "none",
        borderRadius:10, overflow:"hidden",
        animation:`up .45s ease both`,
        transition:"border-color .2s, transform .2s",
        transform:hov?"translateY(-2px)":"none",
      }}>

      {/* Rank ribbon (presentation only): #1 best match, #2, #3 with the match % already computed by the engine */}
      {p.slotType && (
        <div className="ff-rank" style={{
          display:"flex", alignItems:"center", justifyContent:"space-between", gap:8,
          padding: p.slotType==="best" ? "9px 13px" : "7px 13px",
          background: p.slotType==="best" ? "#5B2A86" : "#F4EFF8",
          color: p.slotType==="best" ? "#FFFFFF" : "#3B185B",
        }}>
          <span style={{ display:"flex", alignItems:"baseline", gap:8, fontWeight:800 }}>
            <span style={{ fontFamily:"'Bodoni Moda',Georgia,serif", fontSize: p.slotType==="best" ? 17 : 14, direction:"ltr" }}>
              #{p.slotType==="best" ? 1 : p.slotType==="mid" ? 2 : 3}
            </span>
            <span style={{ fontSize: p.slotType==="best" ? 12 : 11 }}>
              {p.slotType==="best" ? (lang==="fr" ? "✨ Le plus proche de vos goûts" : "✨ الأكثر مطابقة لذوقك")
                : p.slotType==="mid" ? (lang==="fr" ? "Un choix proche de vos goûts" : "اختيار قريب من ذوقك")
                : (lang==="fr" ? "Un autre choix proche de vos goûts" : "اختيار آخر قريب من ذوقك")}
            </span>
          </span>
        </div>
      )}

      {/* Image + Info */}
      <div style={{ display:"flex" }}>
        <div style={{ width:115, flexShrink:0, position:"relative" }}>
          <img src={p.image} alt={p.name}
            style={{ width:"100%", height:"100%", objectFit:"cover", display:"block", minHeight:155 }}
            onError={e=>e.target.style.display="none"}/>
          <div style={{ position:"absolute", inset:0,
            background:"linear-gradient(to right,transparent 30%,rgba(255,255,255,0.92))" }}/>
          <div style={{ position:"absolute", bottom:6, left:0, right:0, textAlign:"center" }}>
            <span style={{
              fontSize:8, fontWeight:800, padding:"2px 6px", borderRadius:99,
              background: p.sizeType==="decant"?"rgba(96,165,250,0.25)":"rgba(91,42,134,0.25)",
              color: p.sizeType==="decant"?"#93C5FD":"#8A5BB8",
            }}>{p.sizeType==="decant"?(TRANSLATIONS[lang||"ar"]).decante:(TRANSLATIONS[lang||"ar"]).full}</span>
          </div>
        </div>

        <div style={{ padding:"13px 13px 10px 10px", flex:1 }}>
          {/* Slot Medal + Why */}
          {slotCfg && (
            <div style={{ marginBottom:6, display:"flex", alignItems:"center", gap:6,
              direction:"ltr", justifyContent:"flex-start" }}>
              <span style={{ fontSize:16 }}>{slotCfg.medal}</span>
              <span style={{ fontSize:10, color:"rgba(91,42,134,0.6)", fontWeight:700,
                direction: lang==="fr" ? "ltr" : "rtl",
                display:"block",
              }}>
                {slotCfg.why}
              </span>
            </div>
          )}

          <div style={{ marginBottom:5 }}><span style={{ fontSize:9, fontWeight:800, color:"#FFFFFF", background:`linear-gradient(135deg,${"#5B2A86"},${"#3B185B"})`, padding:"2px 8px", borderRadius:99, letterSpacing:1.5 }}>{p.brand}</span></div>
          <div style={{ fontSize:15, fontWeight:800, color:"#211F23", lineHeight:1.2, marginBottom:4 }}>{p.name}</div>
          <div style={{ fontSize:9, color:"rgba(91,42,134,0.7)", marginBottom:6 }}>{p.size}</div>

          {/* Highlights */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginBottom:7 }}>
            {(p.notes?.base||[]).slice(0,3).map(n=>{
              const hit = matchedNotes.some(m=>m.toLowerCase()===n.toLowerCase());
              return (
                <span key={n} style={{
                  fontSize:9, fontWeight:hit?700:400,
                  color: hit?"#5B2A86":"rgba(33,31,35,0.5)",
                  background: hit?"rgba(91,42,134,0.1)":"rgba(33,31,35,0.04)",
                  border:`1px solid ${hit?"rgba(91,42,134,0.25)":"rgba(33,31,35,0.06)"}`,
                  padding:"1px 6px", borderRadius:99,
                }}>{hit&&"✦ "}{n}</span>
              );
            })}
          </div>

          {/* Price + Sprays */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div style={{ display:"flex", alignItems:"baseline", gap:6 }}>
              <span style={{ fontSize:18, fontWeight:900, color:"#5B2A86" }}>
                {p.price}<span style={{ fontSize:10, fontWeight:600 }}> د.م</span>
              </span>
              {p.originalPrice && (
                <span style={{ fontSize:10, color:"rgba(91,42,134,0.5)", textDecoration:"line-through" }}>{p.originalPrice}</span>
              )}
            </div>
            <div style={{ fontSize:10, color:"rgba(91,42,134,0.7)", textAlign:"left" }}>
              {sprays.icon} {sprays.text}
            </div>
          </div>
        </div>
      </div>

      {/* Why + Sensory + Notes */}
      <div style={{ padding:"10px 13px 6px",
        borderTop:"1px solid rgba(33,31,35,0.04)",
        background:"rgba(33,31,35,0.035)" }}>

        {/* Occasion badge — من خصائص العطر نفسه */}
        {p.occasion && (
          <div style={{ fontSize:10, color:"rgba(91,42,134,0.65)", fontWeight:700, marginBottom:8 }}>
            {getOccasionBadge((p.occasion||[])[0] || "daily", lang, ans?.occasion)}
          </div>
        )}

        {/* Match Score — خفيف للـ 3 عطور */}
        {ans && p.slotType && (()=>{
          const {criteria} = calcMatchScore(p, ans);
          const isBest = p.slotType==="best";
          return (
            <div style={{ marginBottom:10 }}>
              {/* Badge صغير للـ 3 */}
              <div style={{
                display:"inline-flex", alignItems:"center", gap:5,
                padding:"3px 10px", borderRadius:99,
                background: isBest ? "rgba(92,184,138,0.1)" : "rgba(91,42,134,0.06)",
                border:`1px solid ${isBest ? "rgba(92,184,138,0.25)" : "rgba(91,42,134,0.12)"}`,
                marginBottom: isBest ? 8 : 0,
              }}>
                <span style={{ fontSize:9, color:"rgba(91,42,134,0.7)", fontWeight:600 }}>
                  {lang==="fr" ? "correspond à vos critères" : "مطابق لذوقك"}
                </span>
              </div>

              {/* Tags — كاملة للأول، مختصرة للثاني والثالث */}
              <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:4 }}>
                {(()=>{
                  if (!criteria || !criteria.length) return [];
                  const isMid = p.slotType==="mid";
                  if (isBest) return criteria;
                  if (isMid)  return criteria.filter(cr=>cr.match);
                  return criteria.filter(cr=>cr.match).slice(0,3);
                })()
                  .map((cr,i)=>(
                    <span key={i} style={{
                      fontSize:9, fontWeight:700,
                      padding:"2px 8px", borderRadius:99,
                      background: cr.match ? "rgba(92,184,138,0.1)" : "rgba(91,42,134,0.04)",
                      color:       cr.match ? "#2E8B5E"              : "rgba(91,42,134,0.5)",
                      border:      `1px solid ${cr.match ? "rgba(92,184,138,0.2)" : "rgba(91,42,134,0.1)"}`,
                    }}>
                      {cr.match ? "✓" : "○"} {lang==="fr" ? cr.label_fr : cr.label_ar}
                    </span>
                  ))
                }
              </div>
            </div>
          );
        })()}

        {/* فقرة واحدة متناسقة — Why + Sensory مدمجين */}
        {ans && (()=>{
          const why     = generateWhyChosen(p, ans, p.slotType||"best", lang);
          const sensory = generateSensoryDesc(p, lang);
          const combined = [why, sensory].filter(Boolean).join(" ");
          return combined ? (
            <div style={{
              fontSize:11, fontWeight:500, color:"rgba(33,31,35,0.72)",
              lineHeight:1.85, marginBottom:8,
              borderRight: lang==="fr" ? "none" : "2px solid rgba(91,42,134,0.25)",
              borderLeft:  lang==="fr" ? "2px solid rgba(91,42,134,0.25)" : "none",
              paddingRight: lang==="fr" ? 0 : 8,
              paddingLeft:  lang==="fr" ? 8 : 0,
              direction: lang==="fr" ? "ltr" : "rtl",
              textAlign: lang==="fr" ? "left" : "right",
            }}>
              {combined}
            </div>
          ) : null;
        })()}

        {/* Notes expandable */}
        <NotesDisplay notes={p.notes} matchedNotes={matchedNotes} lang={lang}/>
      </div>

      {/* CTA */}
      <div style={{ padding:"0 11px 11px", display:"flex", gap:6 }}>
        <a href={p.url || undefined} target="_blank" rel="noopener noreferrer"
  onClick={()=>window.track && window.track("buy_click",{perfume:p.name,price:p.price})}
  style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center",
    background:`linear-gradient(135deg,${"#5B2A86"},${"#3B185B"})`,
    color:"#FFFFFF", textDecoration:"none", borderRadius:10, padding:"11px 0",
            fontSize:12, fontWeight:800, fontFamily:"inherit" }}>
          <span style={{display:"flex",alignItems:"center",gap:5}}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {CONFIG.MARKETPLACE ? (p.url ? (lang==="fr" ? "Voir chez " : "متوفر عند ") + (p.store || (lang==="fr" ? "le magasin" : "المحل")) : (lang==="fr" ? "Bientôt chez nos partenaires" : "قريباً عند المحلات الشريكة")) : (TRANSLATIONS[lang||"ar"]).buyBtn}
            </span>
        </a>
       <a href={waLink(p)} target="_blank" rel="noopener noreferrer"
  onClick={()=>window.track && window.track("whatsapp_click",{perfume:p.name})}
  style={{ display: CONFIG.MARKETPLACE ? "none" : "flex", alignItems:"center", justifyContent:"center", gap:4,
    border:"1px solid rgba(37,211,102,0.28)", color:"rgba(37,211,102,0.8)",
            textDecoration:"none", borderRadius:10, padding:"11px 12px",
            fontSize:11, fontWeight:700, fontFamily:"inherit" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.116 1.527 5.847L.057 23.998l6.304-1.654A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.003-1.371l-.359-.213-3.722.976.994-3.634-.234-.373A9.818 9.818 0 1112 21.818z"/>
          </svg>
          WA
        </a>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  RESULTS PAGE (site page mode only) — presentation layer
//  Reuses: res.main / res.similar from getResults(), _pct, calcMatchScore(),
//  generateWhyChosen(), autoImpressions(), similarityScore(), PERSONA data.
//  It does not score, filter or rank anything itself.
// ═══════════════════════════════════════════════════════════════
const RV_LABELS = {
  ar: {
    gender:  { men:"رجالي", women:"نسائي", unisex:"للجنسين" },
    family:  { floral:"زهري", woody:"خشبي", fresh:"منعش", citrus:"حمضي", aquatic:"بحري", oriental:"شرقي", heavy:"عميق", sweet:"حلو", clean:"نظيف", musky:"مسكي", fruity:"فاكهي", leather:"جلدي" },
    occasion:{ daily:"يومي", evening:"سهرات", dates:"مواعيد", travel:"سفر", allday:"كل وقت" },
    season:  { summer:"صيف", spring:"ربيع", autumn:"خريف", fall:"خريف", winter:"شتاء", allseasons:"كل الفصول" },
    vibe:    { luxury:"فخامة", elegant:"أناقة", confident:"ثقة", attractive:"جاذبية", fresh_imp:"خفة", mysterious:"غموض", longlast:"أثر طويل", firstlook:"انطباع أول" },
    title:"العطور المناسبة لك",
    sub:"بناءً على اختياراتك، هذه أفضل العطور التي وجدناها لك.",
    featured:"أفضل اختيار لك", alt:"اختيار قوي",
    match:"Match", why:"لماذا اخترناه لك؟",
    matchShort:"توافق", matchHint:"درجة التوافق بين اختياراتك وهذا العطر",
    rankLine:["✨ الأكثر مطابقة لذوقك", "اختيار قريب من ذوقك", "اختيار آخر قريب من ذوقك"],
    rows:{ gender:"لمن", family:"العائلة", vibe:"الطابع", occasion:"المناسبة", season:"الفصل", alsoOcc:"مناسبات أخرى", alsoSeason:"فصول أخرى", sprays:"الرشات" }, about:"تقريباً",
    profileSub:"بناءً على اختياراتك", profileNote:"اخترنا لك العطور الأقرب لذوقك.", top3:"أفضل 3 عطور لك",
    view:"عرض العطر", where:"أين تجده؟", buy:"عرض المنتج", price:"درهم",
    approx:"تقريباً", more:"قد تعجبك هذه أيضاً", retry:"أعد الاختبار", all:"اكتشف جميع العطور",
    sponsored:"Sponsorisé",
    reasons:{ gender:"عطر", family:"من العائلة العطرية التي تفضّلها", occasion:"مناسب للمناسبة التي اخترتها", season:"يناسب الفصل", notes:"فيه نوتات قريبة من ذوقك", impression:"يعطي الانطباع الذي تريده", longevity:"الثبات الذي تريده" },
  },
  fr: {
    gender:  { men:"Homme", women:"Femme", unisex:"Mixte" },
    family:  { floral:"Floral", woody:"Boisé", fresh:"Frais", citrus:"Hespéridé", aquatic:"Aquatique", oriental:"Oriental", heavy:"Intense", sweet:"Gourmand", clean:"Propre", musky:"Musqué", fruity:"Fruité", leather:"Cuir" },
    occasion:{ daily:"Quotidien", evening:"Soirée", dates:"Rendez-vous", travel:"Voyage", allday:"Toute occasion" },
    season:  { summer:"Été", spring:"Printemps", autumn:"Automne", fall:"Automne", winter:"Hiver", allseasons:"Toutes saisons" },
    vibe:    { luxury:"Luxe", elegant:"Élégance", confident:"Assurance", attractive:"Séduction", fresh_imp:"Légèreté", mysterious:"Mystère", longlast:"Sillage", firstlook:"Première impression" },
    title:"Les parfums faits pour vous",
    sub:"D'après vos réponses, voici les meilleurs parfums que nous avons trouvés pour vous.",
    featured:"Votre meilleur choix", alt:"Autre excellent choix",
    match:"Match", why:"Pourquoi ce choix ?",
    matchShort:"Affinité", matchHint:"Degré d'affinité entre vos choix et ce parfum",
    rankLine:["✨ Le plus proche de vos goûts", "Un choix proche de vos goûts", "Un autre choix proche de vos goûts"],
    rows:{ gender:"Pour", family:"Famille", vibe:"Caractère", occasion:"Occasion", season:"Saison", alsoOcc:"Autres occasions", alsoSeason:"Autres saisons", sprays:"Pulvérisations" }, about:"Environ",
    profileSub:"D'après vos réponses", profileNote:"Nous avons choisi les parfums les plus proches de vos goûts.", top3:"Vos 3 meilleurs parfums",
    view:"Voir le parfum", where:"Où le trouver ?", buy:"Voir le produit", price:"DH",
    approx:"environ", more:"Vous pourriez aussi aimer", retry:"Refaire le quiz", all:"Découvrir tous les parfums",
    sponsored:"Sponsorisé",
    reasons:{ gender:"Parfum", family:"Dans la famille que vous préférez", occasion:"Adapté à votre occasion", season:"Adapté à la saison", notes:"Des notes proches de vos goûts", impression:"Donne l'impression recherchée", longevity:"La tenue souhaitée" },
  },
};
const rvL = (lang) => RV_LABELS[lang === "fr" ? "fr" : "ar"];
const rvJoin = (map, arr) => (arr || []).map(v => map[v] || v).filter(Boolean);
const rvUniq = (arr) => arr.filter((v, i) => arr.indexOf(v) === i);
const rvSeasons = (L, p) => (p.season || []).includes("allseasons") ? [L.season.allseasons] : rvUniq(rvJoin(L.season, p.season));

// Reasons = only the calcMatchScore() criteria that matched. Criteria order is fixed in calcMatchScore:
// gender, character, occasion, season, [longevity if asked], notes, [impression if asked].
function rvReasons(p, ans, lang) {
  const L = rvL(lang);
  const { criteria } = calcMatchScore(p, ans);
  const kinds = ["gender", "family", "occasion", "season"];
  if (ans.longevity) kinds.push("longevity");
  kinds.push("notes");
  if (ans.impression) kinds.push("impression");
  return criteria.map((cr, i) => ({ ...cr, kind: kinds[i] }))
    .filter(cr => cr.match && cr.kind)
    .map(cr => {
      const label = lang === "fr" ? cr.label_fr : cr.label_ar;
      if (cr.kind === "notes") return L.reasons.notes + " (" + label + ")";
      if (cr.kind === "gender") return L.reasons.gender + " " + label;
      return L.reasons[cr.kind] + " · " + label;
    });
}

// Stores only if the database has them (p.stores[] or p.url/p.store). Nothing is invented.
function rvStores(p) {
  // offers from the Sheet (Perfumes → Offers → Stores): in stock, active store; each with its page and/or WhatsApp
  if (Array.isArray(p.stores) && p.stores.length) return p.stores.filter(s => s && (s.page || s.whatsapp || s.url))
    .map(s => ({ ...s, page: s.page !== undefined ? s.page : (/^https:\/\/wa\.me\//.test(s.url || "") ? "" : s.url),
                       whatsapp: s.whatsapp !== undefined ? s.whatsapp : (/^https:\/\/wa\.me\//.test(s.url || "") ? s.url : "") }));
  if (p.url) return [{ name: p.store || "", price: p.price, page: p.url, whatsapp: "" }];
  return [];
}
// "You may also like": the engine's own res.similar first, then the next fragrances from the
// same similarityScore() ranking and the same filters getResults() uses — no new algorithm.
function rvMoreLikeThis(res, ans, n) {
  const top = res.main[0];
  if (!top) return res.similar || [];
  const used = new Set([...res.main.map(p => p.id), ...(res.similar || []).map(p => p.id)]);
  const g = ans.gender || "unisex";
  const genderOk = p => {
    const pg = p.gender || [];
    if (g === "men") return pg.includes("men") || pg.includes("unisex");
    if (g === "women") return pg.includes("women") || pg.includes("unisex");
    return true;
  };
  const extra = getProducts()
    .filter(p => p.active !== false && !used.has(p.id) && genderOk(p))
    .map(p => ({ ...p, _simScore: similarityScore(top, p) }))
    .sort((a, b) => b._simScore - a._simScore);
  return [...(res.similar || []), ...extra].slice(0, n);
}

// Card facts: only what is specific to this fragrance. Values that just repeat the visitor's own answers
// (shown once in the profile above the cards) are left out; anything that differs is kept.
// «الرشات»: how many sprays are enough, estimated from the perfume's data (calcSprays)
function rvSprays(p, L, lang) {
  const sp = calcSprays(p.concentration, p.character?.[0], p.season?.[0], lang);
  return "💧 " + L.about + " " + sp.text + " (" + sp.tip + ")";
}
function RVFacts({ p, L, ans, lang }) {
  const occUser = new Set([ans.occasion, mapOccasion(ans.occasion)].filter(Boolean));
  const genderDiffers = ans.gender && !(p.gender || []).includes(ans.gender);
  const extraOcc = (p.occasion || []).filter(o => !occUser.has(o));
  const seasons = p.season || [];
  const seasonDiffers = ans.season === "allseasons" ? !seasons.includes("allseasons") : seasons.includes("allseasons");
  const extraSeason = ans.season && ans.season !== "allseasons" && !seasons.includes("allseasons")
    ? seasons.filter(s => !(ans.season === "summer" ? ["summer", "spring"] : ans.season === "winter" ? ["winter", "autumn", "fall"] : [ans.season]).includes(s)) : [];
  const rows = [
    [L.rows.family, rvJoin(L.family, (p.character || []).slice(0, 3))],
    [L.rows.vibe, rvJoin(L.vibe, autoImpressions(p.character, p.occasion).slice(0, 2))],
    genderDiffers ? [L.rows.gender, rvJoin(L.gender, p.gender)] : null,
    extraOcc.length ? [L.rows.alsoOcc, rvUniq(rvJoin(L.occasion, extraOcc))] : null,
    seasonDiffers ? [L.rows.season, rvSeasons(L, p)] : extraSeason.length ? [L.rows.alsoSeason, rvUniq(rvJoin(L.season, extraSeason))] : null,
    [L.rows.sprays, [rvSprays(p, L, lang)]],
  ].filter(r => r && r[1].length);
  return (
    <dl className="ffr-facts">
      {rows.map(([k, v]) => (
        <div key={k}><dt>{k}</dt><dd>{v.join(" · ")}</dd></div>
      ))}
    </dl>
  );
}

// "علاش اخترناه ليك؟" — what makes THIS fragrance stand out next to the other two results.
// Built only from fields of the three fragrances (character, impressions, notes vs the visitor's family, price)
// and the existing match %; never repeats the shared profile (gender / occasion / season).
const RV_VIBE_DEF = { luxury:"الفخامة", elegant:"الأناقة", confident:"الثقة", attractive:"الجاذبية", fresh_imp:"الخفة", mysterious:"الغموض", longlast:"الأثر الطويل", firstlook:"الانطباع الأول" };
function rvDistinct(p, peers, ans, lang) {
  const L = rvL(lang), fr = lang === "fr";
  const out = [];
  const isTop = p.slotType === "best";
  if (isTop) out.push(fr ? "Le plus proche de vos réponses" : "الأقرب لاختياراتك");
  // a family no other result has
  const peerFams = new Set(peers.flatMap(x => x.character || []));
  const ownFam = (p.character || []).find(c => !peerFams.has(c) && L.family[c]);
  if (ownFam) out.push(fr ? `Le seul des trois avec une touche ${L.family[ownFam].toLowerCase()}` : `الوحيد بين الثلاثة الذي فيه طابع ${L.family[ownFam]}`);
  // its main family is the one the visitor chose, while the others only have it as a secondary note
  const userFam = mapCharacter(ans.character);
  const primary = (p.character || [])[0];
  if (!ownFam && (primary === ans.character || primary === userFam) && peers.some(x => (x.character || [])[0] !== primary) && L.family[primary])
    out.push(fr ? `La famille ${L.family[primary].toLowerCase()} est son caractère principal` : `طابعه الأساسي ${L.family[primary]}`);
  // a dominant impression the other two do not lead with
  const vibe = autoImpressions(p.character, p.occasion)[0];
  if (vibe && L.vibe[vibe] && peers.every(x => autoImpressions(x.character, x.occasion)[0] !== vibe))
    out.push(fr ? `Il penche davantage vers : ${L.vibe[vibe].toLowerCase()}` : `يميل أكثر إلى ${RV_VIBE_DEF[vibe] || ("ال" + L.vibe[vibe])}`);
  // notes close to the visitor's family: the most of the three
  const count = x => { const prefs = NOTES_PREFS[mapCharacter(ans.character || "heavy")] || []; return [...(x.notes?.top||[]), ...(x.notes?.middle||[]), ...(x.notes?.base||[])].filter(n => prefs.some(pn => n.toLowerCase().includes(pn.toLowerCase()))).length; };
  const n = count(p);
  if (n > 0 && peers.every(x => count(x) < n)) out.push(fr ? `Le plus de notes proches de vos goûts (${n})` : `فيه أكثر نوتات قريبة من ذوقك (${n})`);
  // price, only when it is the most affordable of the three
  if (p.price && peers.length && peers.every(x => x.price && x.price > p.price))
    out.push(fr ? `Le plus abordable des trois (≈ ${p.price} ${L.price})` : `الأقل ثمناً بين الثلاثة (≈ ${p.price} ${L.price})`);
  if (!out.length && n > 0) out.push(fr ? `${n} notes proches de vos goûts` : `فيه ${n} نوتات قريبة من ذوقك`);
  if (!out.length) out.push(fr ? "Proche de vos réponses" : "قريب من اختياراتك");
  return out.slice(0, 3);
}

function RVStores({ p, L, lang }) {
  const stores = rvStores(p);
  const [open, setOpen] = useState(false);
  if (!stores.length) return null;
  const fr = lang === "fr", n = stores.length;
  const count = fr ? (n === 1 ? "1 magasin" : n + " magasins") : (n === 1 ? "متجر واحد" : n + " متاجر");
  const listId = "ffr-stores-" + String(p.id).replace(/[^\w-]/g, "");
  const track = (event, s) => window.track && window.track(event, { perfume: p.name, pid: p.id, price: s.price || p.price, store: s.name || "" });
  return (
    <div className={"ffr-stores" + (open ? " is-open" : "")}>
      <button type="button" className="ffr-stores-toggle" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(o => !o)}>
        <span className="ffr-stores-title">{L.where}</span>
        <span className="ffr-stores-count">· {count}</span>
        <svg className="ffr-stores-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <ul id={listId} hidden={!open}>
        {stores.map((s, i) => {
          const name = s.name || (fr ? "Magasin partenaire" : "محل شريك");
          return (
            <li key={(s.storeId || "") + i}>
              <div className="ffr-store-id">
                {s.page
                  ? <a className="ffr-store-name" href={s.page} target="_blank" rel="noopener noreferrer" onClick={() => track("buy_click", s)}>{name}</a>
                  : <span className="ffr-store-name">{name}</span>}
                {s.city ? <span className="ffr-store-city">{s.city}</span> : null}
              </div>
              {/* what this store has: full bottle and/or decant (Offers → size_type); no price on the results page */}
              {(s.formats || []).length ? (
                <span className="ffr-store-formats" aria-label={fr ? "Disponible en" : "متوفر"}>
                  {s.formats.map(f => <span key={f} className={"ffr-fmt ffr-fmt-" + f}>{f === "decant" ? (fr ? "Décante" : "ديكونط") : (fr ? "Flacon complet" : "قنينة كاملة")}</span>)}
                </span>
              ) : null}
              {s.whatsapp ? (
                <a className="ffr-store-wa" href={s.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", s)}>
                  {fr ? "💬 Commander sur WhatsApp" : "💬 اطلب عبر واتساب"}
                </a>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SENSORY EXPERIENCE «🌸 تجربة الرائحة» (results page, presentation only)
//  Built ONLY from data that exists on the fragrance: notes.top / notes.middle / notes.base,
//  character, occasion, season — plus the visitor's own answers for personalisation.
//  No notes, longevity or projection are invented: a note is named only if it is in the data,
//  and its texture comes from the note itself (RV_NOTES). Third-person, gender-neutral wording.
// ═══════════════════════════════════════════════════════════════
// note → [Arabic name, French name, texture family]
const RV_NOTES = {
  "Aldehydes":["الألدهيدات","les aldéhydes","aldehyde"], "Almond":["اللوز","l'amande","gourmand"], "Amber":["العنبر","l'ambre","resin"],
  "Ambergris":["العنبر الرمادي","l'ambre gris","musk"], "Amberwood":["خشب العنبر","le bois ambré","wood"], "Ambrette":["بذور الأمبريت","l'ambrette","musk"],
  "Ambroxan":["الأمبروكسان","l'ambroxan","musk"], "Apple":["التفاح","la pomme","fruit"], "Apricot":["المشمش","l'abricot","fruit"],
  "Bamboo":["الخيزران","le bambou","green"], "Bay Leaf":["ورق الغار","le laurier","green"], "Bergamot":["البرغموت","la bergamote","citrus"],
  "Birch":["خشب البتولا","le bouleau","wood"], "Black Currant":["الكشمش الأسود","le cassis","fruit"], "Blackberry":["التوت الأسود","la mûre","fruit"],
  "Blood Mandarin":["اليوسفي الأحمر","la mandarine sanguine","citrus"], "Brown Sugar":["السكر البني","le sucre brun","gourmand"], "Cacao":["الكاكاو","le cacao","gourmand"],
  "Caramel":["الكراميل","le caramel","gourmand"], "Cardamom":["الهيل","la cardamome","spice"], "Cashmeran":["الكشميران","le cashmeran","musk"],
  "Cedar":["الأرز","le cèdre","wood"], "Chestnut":["الكستناء","la châtaigne","gourmand"], "Chili":["الفلفل الحار","le piment","spice"],
  "Chocolate":["الشوكولاتة","le chocolat","gourmand"], "Cinnamon":["القرفة","la cannelle","spice"], "Clary Sage":["المريمية","la sauge sclarée","green"],
  "Clove":["القرنفل","le clou de girofle","spice"], "Coffee":["القهوة","le café","gourmand"], "Cotton Candy":["حلوى القطن","la barbe à papa","gourmand"],
  "Cumin":["الكمون","le cumin","spice"], "Dates":["التمر","la datte","gourmand"], "Fir Resin":["راتنج التنوب","la résine de sapin","resin"],
  "Flint":["حجر الصوان","le silex","mineral"], "Freesia":["الفريزيا","le freesia","floral"], "Gardenia":["الغاردينيا","le gardénia","white_floral"],
  "Geranium":["الجيرانيوم","le géranium","floral"], "Ginger":["الزنجبيل","le gingembre","spice"], "Gourmand":["نوتات حلوة","des notes gourmandes","gourmand"],
  "Grapefruit":["الجريب فروت","le pamplemousse","citrus"], "Green Apple":["التفاح الأخضر","la pomme verte","fruit"], "Guaiac Wood":["خشب الغاياك","le bois de gaïac","wood"],
  "Heliotrope":["الهليوتروب","l'héliotrope","powder"], "Honey":["العسل","le miel","gourmand"], "Incense":["البخور","l'encens","resin"],
  "Iris":["الإيريس","l'iris","powder"], "Jasmine":["الياسمين","le jasmin","white_floral"], "Java Vetiver":["الفيتيفر","le vétiver","wood"],
  "Juniper":["العرعر","le genièvre","green"], "Labdanum":["اللابدانوم","le labdanum","resin"], "Lavender":["اللافندر","la lavande","green"],
  "Leather":["الجلد","le cuir","leather"], "Lemon":["الليمون","le citron","citrus"], "Lily":["الزنبق","le lys","white_floral"],
  "Lime":["الليم","le citron vert","citrus"], "Litchi":["الليتشي","le litchi","fruit"], "Mandarin":["اليوسفي","la mandarine","citrus"],
  "Melon":["البطيخ","le melon","fruit"], "Mint":["النعناع","la menthe","green"], "Musk":["المسك","le musc","musk"],
  "Neroli":["النيرولي","le néroli","white_floral"], "Nutmeg":["جوزة الطيب","la noix de muscade","spice"], "Oakmoss":["طحلب البلوط","la mousse de chêne","green"],
  "Olive Blossom":["زهر الزيتون","la fleur d'olivier","floral"], "Orange":["البرتقال","l'orange","citrus"], "Orange Blossom":["زهر البرتقال","la fleur d'oranger","white_floral"],
  "Orchid":["الأوركيد","l'orchidée","floral"], "Orris":["جذر السوسن","l'iris (orris)","powder"], "Osmanthus":["الأوسمانثوس","l'osmanthus","floral"],
  "Oud":["العود","l'oud","resin"], "Patchouli":["الباتشولي","le patchouli","wood"], "Peach":["الخوخ","la pêche","fruit"],
  "Pear":["الإجاص","la poire","fruit"], "Peony":["الفاوانيا","la pivoine","floral"], "Pepper":["الفلفل","le poivre","spice"],
  "Peru Balsam":["بلسم البيرو","le baume du Pérou","resin"], "Pineapple":["الأناناس","l'ananas","fruit"], "Pink Pepper":["الفلفل الوردي","la baie rose","spice"],
  "Plum":["البرقوق","la prune","fruit"], "Praline":["البرالين","la praline","gourmand"], "Rangoon Creeper":["زهرة الرانغون","la liane de Rangoon","white_floral"],
  "Raspberry":["توت العليق","la framboise","fruit"], "Red Berries":["التوت الأحمر","les fruits rouges","fruit"], "Rhubarb":["الراوند","la rhubarbe","green"],
  "Rose":["الورد","la rose","floral"], "Rosemary":["إكليل الجبل","le romarin","green"], "Rosewood":["خشب الورد","le bois de rose","wood"],
  "Rum":["الروم","le rhum","boozy"], "Saffron":["الزعفران","le safran","spice"], "Sandalwood":["خشب الصندل","le santal","wood"],
  "Sea Notes":["نوتات البحر","les notes marines","marine"], "Sichuan Pepper":["فلفل سيتشوان","le poivre de Sichuan","spice"], "Spices":["التوابل","les épices","spice"],
  "Star Anise":["اليانسون النجمي","l'anis étoilé","spice"], "Strawberry":["الفراولة","la fraise","fruit"], "Styrax":["الميعة","le styrax","resin"],
  "Tangerine":["اليوسفي","la tangerine","citrus"], "Tea":["الشاي","le thé","green"], "Tobacco":["التبغ","le tabac","leather"],
  "Tonka Bean":["حبوب التونكا","la fève tonka","gourmand"], "Tropical Fruits":["الفواكه الاستوائية","les fruits tropicaux","fruit"], "Tuberose":["المسك الرومي","la tubéreuse","white_floral"],
  "Vanilla":["الفانيليا","la vanille","gourmand"], "Vetiver":["الفيتيفر","le vétiver","wood"], "Violet":["البنفسج","la violette","powder"],
  "Violet Leaf":["ورق البنفسج","la feuille de violette","green"], "White Amber":["العنبر الأبيض","l'ambre blanc","musk"], "White Musk":["المسك الأبيض","le musc blanc","musk"],
  "White Rose":["الورد الأبيض","la rose blanche","floral"], "White Woods":["الأخشاب البيضاء","les bois blancs","wood"], "Woody Notes":["نوتات خشبية","des notes boisées","wood"],
  "Ylang-Ylang":["اليلانغ يلانغ","l'ylang-ylang","white_floral"],
  "Lily-of-the-Valley":["زنبق الوادي","le muguet","white_floral"],
  "Benzoin":["الجاوي","le benjoin","resin"],
  "Citrus":["الحوامض","les agrumes","citrus"],
  "Sage":["المريمية","la sauge","green"],
  "Green Notes":["نوتات خضراء","des notes vertes","green"],
  "Sugar":["السكر","le sucre","gourmand"],
  "Blood Orange":["البرتقال الأحمر","l'orange sanguine","citrus"],
  "Calone":["نوتات بحرية","la calone","marine"],
  "Moss":["الطحلب","la mousse","green"],
  "Suede":["الجلد الناعم","le daim","leather"],
  "Anise":["اليانسون","l'anis","spice"],
  "Cassia":["القرفة الصينية","la cassia","spice"],
  "Magnolia":["الماغنوليا","le magnolia","floral"],
  "Coconut":["جوز الهند","la noix de coco","gourmand"],
  "Bitter Orange":["الليمون المر","l'orange amère","citrus"],
  "Basil":["الحبق","le basilic","green"],
  "Caraway":["الكروية","le carvi","spice"],
  "Cypress":["السرو","le cyprès","wood"],
  "Fruity Notes":["نوتات فاكهية","des notes fruitées","fruit"],
  "Papaya":["البابايا","la papaye","fruit"],
  "Beeswax":["شمع العسل","la cire d'abeille","gourmand"],
  "Licorice":["عرق السوس","la réglisse","gourmand"],
  "Mimosa":["الميموزا","le mimosa","powder"],
  "Tiare Flower":["زهرة التياري","la fleur de tiaré","white_floral"],
  "Ginger Flower":["زهرة الزنجبيل","la fleur de gingembre","floral"],
  "Salt":["الملح","le sel","mineral"],
  "Cashmere Wood":["خشب الكشمير","le bois de cachemire","wood"],
  "Marigold":["القطيفة","le souci","floral"],
  "Aloe Vera":["الألوفيرا","l'aloe vera","green"],
  "Meringue":["المرنغ","la meringue","gourmand"],
  "Pear Blossom":["زهر الإجاص","la fleur de poirier","floral"],
  "Frangipani":["الفرانجيباني","le frangipanier","white_floral"],
  "Almond Blossom":["زهر اللوز","la fleur d'amandier","floral"],
  "Toffee":["التوفي","le caramel au beurre","gourmand"],
  "Mastic":["المسكة الحرة","le mastic","resin"],
  "Mineral Notes":["نوتات معدنية","des notes minérales","mineral"],
  "Coriander":["القصبر","la coriandre","spice"],
  "Carnation":["القرنفل الزهري","l'œillet","floral"],
  "Fir":["التنوب","le sapin","wood"],
  "Spicy Notes":["نوتات حارة","des notes épicées","spice"],
  "Elemi":["الإيليمي","l'élémi","resin"],
  "Floral Notes":["نوتات زهرية","des notes florales","floral"],
  "Thyme":["الزعتر","le thym","green"],
  "Animalic Notes":["نوتات حيوانية","des notes animales","leather"],
  "Datura":["الداتورا","le datura","white_floral"],
  "Red Currant Leaf":["ورق الكشمش","la feuille de groseillier","green"],
  "Cactus":["الصبار","le cactus","green"],
  "Pimento Leaf":["ورق البهار","la feuille de piment","spice"],
  "Oriental Notes":["نوتات شرقية","des notes orientales","resin"],
};
// the same note written another way in the catalogue: origin words, spellings, close names
const RV_NOTE_ALIAS = {
  "Mandarin Orange":"Mandarin", "Green Mandarin":"Mandarin", "Orris Root":"Orris", "Agarwood":"Oud", "Cedarwood":"Cedar", "Red Cedar":"Cedar",
  "Vanila":"Vanilla", "Black Vanilla Husk":"Vanilla", "Sandlwood":"Sandalwood", "Freeseia":"Freesia", "Olibanum":"Incense", "Frankincense":"Incense",
  "Seawater":"Sea Notes", "Sea Water":"Sea Notes", "Water Notes":"Sea Notes", "Watery Notes":"Sea Notes", "Marine Notes":"Sea Notes", "Aquozone":"Sea Notes", "Calypsone":"Sea Notes",
  "Juniper Berries":"Juniper", "Jasmine Sambac":"Jasmine", "Water Jasmine":"Jasmine", "Patchouli Leaf":"Patchouli", "Granny Smith Apple":"Green Apple",
  "Red Apple":"Apple", "Candy Apple":"Apple", "White Peach":"Peach", "White Pear":"Pear", "Pink Grapefruit":"Grapefruit", "Chinese Cinnamon Wood":"Cinnamon",
  "White Honey":"Honey", "White Sandalwood":"Sandalwood", "Cappuccino":"Coffee", "Green Leaves":"Green Notes", "Green Accord":"Green Notes",
  "Tahitian Tiare Flower":"Tiare Flower", "Mastic Or Lentisque":"Mastic", "Brown sugar":"Brown Sugar", "Lily Of The Valley":"Lily-of-the-Valley",
};
const RV_ORIGIN = /^(sicilian|calabrian|madagascar|moroccan|bulgarian|egyptian|indonesian|tunisian|haitian|brazilian|italian|chinese|cambodian|turkish|indian|mysore|virginia|bourbon|tahitian|french|damask|taif|laotian|tonkin)\s+/i;
const RV_NOTE_LC = {}; Object.keys(RV_NOTES).forEach(k => { RV_NOTE_LC[k.toLowerCase()] = k; });
Object.keys(RV_NOTE_ALIAS).forEach(k => { RV_NOTE_LC[k.toLowerCase()] = RV_NOTE_ALIAS[k]; });
// the RV_NOTES key for a note as written in the catalogue, or "" when it is not known
function rvNote(n) {
  const t = String(n || "").trim().replace(/\s+/g, " ");
  if (RV_NOTES[t]) return t;
  return RV_NOTE_LC[t.toLowerCase()] || RV_NOTE_LC[t.replace(RV_ORIGIN, "").toLowerCase()] || "";
}

// texture of each note family — describes how the family feels, never a performance claim
const RV_TEXTURE = {
  ar: {
    citrus:["نفحة مشرقة ومنعشة","إشراقة حمضية صافية","انتعاش حمضي خفيف"],
    spice:["دفء حار خفيف","لمسة حارة فيها بعض الحدة","دفء متبل"],
    floral:["نعومة زهرية","طابع زهري رقيق","زهور ناعمة ومشرقة"],
    white_floral:["زهور بيضاء غنية وناعمة","نعومة زهرية كريمية","طابع زهري أبيض دافئ"],
    fruit:["حلاوة فاكهية مشرقة","طابع فاكهي عصيري","نضارة فاكهية حلوة"],
    green:["انتعاش عشبي","طابع عشبي هادئ","خضرة باردة ونظيفة"],
    marine:["برودة مائية","إحساس مائي خفيف","انتعاش بارد مثل الماء"],
    wood:["دفء خشبي جاف","حضور خشبي أنيق","طابع خشبي هادئ"],
    resin:["عمق دافئ وغني","دفء راتنجي كثيف","عمق مخملي دافئ"],
    gourmand:["حلاوة كريمية","دفء حلو ومخملي","حلاوة دافئة ناعمة"],
    musk:["نعومة نظيفة","أثر مسكي ناعم","دفء نظيف وهادئ"],
    powder:["لمسة بودرية ناعمة","نعومة بودرية أنيقة","طابع بودري هادئ"],
    leather:["عمق جاف فيه دفء","دفء داكن وجاف","طابع جاف وغني"],
    aldehyde:["إشراقة نظيفة فيها قليل من البودرة","لمعة نظيفة وبودرية"],
    mineral:["لمسة معدنية باردة","برودة حجرية خفيفة"],
    boozy:["دفء كحولي حلو","لمسة دافئة مثل الروم"],
  },
  fr: {
    citrus:["une touche lumineuse et fraîche","un éclat hespéridé limpide","une fraîcheur zestée"],
    spice:["une chaleur légèrement poivrée","une pointe épicée un peu vive","une chaleur épicée"],
    floral:["une douceur florale","un caractère floral délicat","des fleurs douces et lumineuses"],
    white_floral:["des fleurs blanches riches et douces","une douceur florale crémeuse","un floral blanc chaleureux"],
    fruit:["une douceur fruitée lumineuse","un côté fruité juteux","une fraîcheur fruitée et sucrée"],
    green:["une fraîcheur aromatique","un caractère herbacé apaisé","un vert frais et propre"],
    marine:["une fraîcheur aquatique","une sensation d'eau légère","une fraîcheur froide et limpide"],
    wood:["une chaleur boisée sèche","une présence boisée élégante","un boisé calme"],
    resin:["une profondeur chaude et riche","une chaleur résineuse dense","une profondeur veloutée"],
    gourmand:["une douceur crémeuse","une chaleur sucrée et veloutée","une douceur tiède et moelleuse"],
    musk:["une douceur propre","un sillage musqué doux","une chaleur propre et calme"],
    powder:["une touche poudrée douce","une douceur poudrée élégante","un caractère poudré apaisé"],
    leather:["une profondeur sèche et chaude","une chaleur sombre et sèche","un caractère sec et riche"],
    aldehyde:["un éclat propre légèrement poudré","une brillance propre et poudrée"],
    mineral:["une touche minérale fraîche","une fraîcheur de pierre"],
    boozy:["une chaleur liquoreuse","une touche chaude comme un rhum"],
  },
};
// sentence openers for each stage — several variants so the three cards do not read alike
const RV_STAGE = {
  ar: {
    top:[(n,t,pl)=>`${pl?"تظهر":"يظهر"} ${n} مباشرة، ${t}.`, (n,t)=>`تبدأ الرائحة ب${n}: ${t}.`, (n,t)=>`البداية فيها ${n}، ${t}.`],
    middle:[(n,t)=>`يتحوّل العطر نحو ${n}، ويصبح فيه ${t}.`, (n,t)=>`يظهر قلبه: ${n}، ${t}.`, (n,t,pl)=>`عندما تهدأ البداية، ${pl?"تبرز":"يبرز"} ${n} ب${t}.`],
    base:[(n,t)=>`يستقر العطر على ${n}، ${t}.`, (n,t)=>`يبقى أثر من ${n}، ${t}.`, (n,t,pl)=>`في القاعدة ${pl?"تظهر":"يظهر"} ${n} ب${t}.`],
    labels:{ top:"أول رشة", middle:"بعد دقائق", base:"الأثر الأخير" },
    and:" و", sep:"، ",
  },
  fr: {
    top:[(n,t)=>`${n} apparaissent tout de suite : ${t}.`, (n,t)=>`Le parfum s'ouvre sur ${n}, avec ${t}.`, (n,t)=>`Le départ réunit ${n} : ${t}.`],
    middle:[(n,t)=>`Le parfum glisse vers ${n} et révèle ${t}.`, (n,t)=>`Le cœur apparaît : ${n}, ${t}.`, (n,t,pl)=>`Quand le départ s'apaise, ${n} ${pl?"prennent":"prend"} le relais avec ${t}.`],
    base:[(n,t)=>`Il se pose sur ${n} : ${t}.`, (n,t)=>`Il reste une trace de ${n}, ${t}.`, (n,t)=>`Le fond révèle ${n}, avec ${t}.`],
    labels:{ top:"Premier contact", middle:"Après quelques minutes", base:"L'empreinte finale" },
    and:" et ", sep:", ",
  },
};
// second sentence of each stage: how the scent feels / moves, inferred only from the note families of the
// layers themselves (warmth goes up, down or stays) — never from performance data, which does not exist
const RV_WARMTH = { citrus:0, marine:0, mineral:1, green:1, fruit:1, aldehyde:1, floral:2, white_floral:3, powder:3, musk:3, spice:4, wood:4, gourmand:5, resin:5, leather:5, boozy:5 };
const RV_FLOW = {
  ar: {
    open:{ citrus:["إحساس بالانتعاش من اللحظة الأولى.","تضيف ضوءاً وخفة للبداية.","البداية صافية وفيها حيوية.","يعطي إحساساً بالخفة من أول لحظة."], spice:["فيها حرارة خفيفة تجذب الانتباه.","البداية فيها بعض الحدة والدفء."],
           fruit:["حلاوتها مشرقة وغير ثقيلة.","تعطي بداية طرية ومبهجة.","البداية فيها حيوية وحلاوة خفيفة."], floral:["النعومة تظهر من البداية.","البداية رقيقة وهادئة.","البداية فيها رقة واضحة."],
           white_floral:["البداية فيها غنى زهري واضح.","النعومة الزهرية تظهر بسرعة.","البداية زهرية وممتلئة."], green:["إحساس عشبي صافي ومريح.","البداية فيها برودة خضراء خفيفة."],
           marine:["إحساس بارد ومائي من البداية.","البداية خفيفة وفيها برودة."], gourmand:["الحلاوة تظهر من البداية.","البداية دافئة وحلوة."],
           resin:["البداية فيها عمق واضح.","من البداية يظهر الدفء."], wood:["البداية جافة وأنيقة.","من البداية يظهر طابع خشبي."],
           powder:["النعومة البودرية تظهر بسرعة.","البداية ناعمة وهادئة."], musk:["البداية ناعمة ونظيفة.","إحساس نظيف من البداية."],
           aldehyde:["فيها لمعة نظيفة تميّز البداية.","البداية مشرقة ونظيفة."], leather:["البداية جافة وفيها عمق.","من البداية يظهر طابع داكن."],
           mineral:["فيها برودة خفيفة غير متوقعة.","البداية صافية وباردة."], boozy:["البداية دافئة وفيها حلاوة.","فيها دفء من البداية."] },
    mid:{ up:["تصبح الرائحة أدفأ وأغنى قليلاً.","تبدأ الحرارة بالظهور شيئاً فشيئاً.","يتعمّق الإحساس ويصبح أدفأ.","يكتسب العطر بعض الدفء والغنى."],
          down:["تصبح الرائحة أخف وأهدأ.","تصبح الرائحة أنعم وأخف قليلاً.","يهدأ الإيقاع وتصبح الرائحة أرق."],
          same:["يبقى الطابع نفسه لكنه يصبح أنعم.","تتماسك الرائحة وتظهر شخصيتها بشكل أوضح.","يبقى نفس الخط لكنه يصبح أكثر امتلاءً.","تتضح شخصيته أكثر دون أن تتغيّر."] },
    end:{ up:["القاعدة أدفأ، وهي التي تمنح العطر عمقه.","يصبح الإحساس أعمق وأهدأ مع الوقت.","يبقى دفء هادئ يختم العطر."],
          down:["الأثر الذي يبقى أخف وأصفى من القلب.","يهدأ العطر ويبقى إحساس أبسط وأنقى.","الختام أخف وأهدأ من القلب."],
          same:["يكمل الأثر نفس الإحساس بهدوء.","يبقى نفس الطابع لكن بشكل أهدأ.","يحافظ الختام على نفس الروح بنعومة.","يستمر نفس الإحساس حتى النهاية، لكن بهدوء."] },
  },
  fr: {
    open:{ citrus:["Une fraîcheur immédiate.","Un départ lumineux et léger."], spice:["Une chaleur légère qui attire l'attention.","Un départ un peu vif et chaleureux."],
           fruit:["Une douceur lumineuse, jamais lourde.","Un départ juteux et gai."], floral:["La douceur se fait sentir dès le départ.","Un départ délicat et calme."],
           white_floral:["Un départ floral riche.","La douceur florale arrive vite."], green:["Une fraîcheur herbacée apaisante.","Un départ légèrement vert et frais."],
           marine:["Une sensation froide et aquatique dès le départ.","Un départ léger et frais."], gourmand:["La douceur se montre dès le départ.","Un départ chaud et sucré."],
           resin:["Un départ déjà profond.","La chaleur est là dès le début."], wood:["Un départ sec et élégant.","Le bois se devine dès le départ."],
           powder:["La douceur poudrée arrive vite.","Un départ doux et calme."], musk:["Un départ doux et propre.","Une sensation propre dès le départ."],
           aldehyde:["Un éclat propre marque le départ.","Un départ lumineux et propre."], leather:["Un départ sec et profond.","Un caractère sombre dès le départ."],
           mineral:["Une fraîcheur inattendue.","Un départ net et frais."], boozy:["Un départ chaud et sucré.","De la chaleur dès le départ."] },
    mid:{ up:["Le parfum devient plus chaud et plus riche.","La chaleur s'installe peu à peu.","L'impression gagne en profondeur."], down:["Le parfum devient plus léger et plus calme.","Le parfum s'adoucit et s'allège.","Le rythme ralentit, le parfum devient plus délicat."],
          same:["Le caractère reste le même, en plus doux.","Le parfum se tient et sa personnalité s'affirme.","La même ligne continue, plus pleine."] },
    end:{ up:["Le fond est plus chaud et donne sa profondeur au parfum.","L'impression devient plus profonde et plus calme.","Une chaleur calme referme le parfum."], down:["Ce qui reste est plus léger et plus net que le cœur.","Le parfum s'apaise et laisse une impression plus simple.","La fin est plus légère que le cœur."],
          same:["L'empreinte prolonge la même sensation, calmement.","Le même caractère demeure, plus discret.","La fin garde le même esprit, en douceur."] },
  },
};

// atmosphere images per family; "when" restricts an image to perfumes whose own data supports it
const RV_ATMOS = {
  ar: {
    fresh:[{t:"إحساس منعش وخفيف، مثل نسمة باردة في يوم صيفي", when:p=>rvHasSeason(p,["summer","spring"])}, {t:"إحساس صافٍ ومنعش، مثل صباح باكر ومشمس"}, {t:"خفة منعشة مثل كأس ماء بارد في يوم حار"}, {t:"إحساس خفيف ومريح مثل نافذة مفتوحة على صباح هادئ"}],
    citrus:[{t:"إشراقة صافية، مثل قشرة ليمون طرية مقشّرة للتو"}, {t:"إشراقة حيوية مثل برتقالة مقشّرة في شمس الصباح"}, {t:"انتعاش حامض وصافٍ مثل كأس عصير بارد"}],
    aquatic:[{t:"إحساس مائي بارد، قريب من هواء البحر في يوم حار", when:p=>rvHasFam(p,["marine"])}, {t:"انتعاش بارد مثل الهواء قرب الماء"}, {t:"صفاء بارد مثل موجة خفيفة على الرمل"}],
    clean:[{t:"إحساس بالنظافة، مثل ملابس نظيفة جفّت للتو تحت الشمس"}, {t:"إحساس نقي مثل صابون أبيض جديد"}, {t:"نظافة خفيفة مثل منشفة بيضاء جفّت تحت الشمس"}],
    musky:[{t:"نعومة نظيفة ودافئة، مثل قماش ناعم قريب من البشرة"}, {t:"دفء ناعم قريب من البشرة مثل حضن هادئ"}, {t:"نعومة مخملية مثل وشاح خفيف في المساء"}],
    floral:[{t:"أناقة هادئة قريبة من إحساس باقة زهور ناعمة في مكان راقٍ"}, {t:"رقة زهرية مثل صباح في حديقة في الربيع", when:p=>rvHasSeason(p,["spring"])}, {t:"نعومة زهرية مثل باقة صغيرة فوق طاولة"}, {t:"إحساس زهري مشرق مثل حديقة في الصباح"}],
    fruity:[{t:"طابع مشرق ومرح، مثل فواكه طازجة مقطّعة للتو"}, {t:"حلاوة مرحة مثل سلة فواكه في الصيف"}, {t:"إحساس حيوي ولذيذ مثل عصير فواكه طازج"}],
    sweet:[{t:"دفء حلو وكريمي يعطي إحساساً بالراحة والهدوء", when:p=>rvHasSeason(p,["winter","autumn"])}, {t:"حلاوة دافئة ومريحة، مثل حلوى طرية خارجة من الفرن", when:p=>rvHasFam(p,["gourmand"])}, {t:"حلاوة ناعمة مثل حلويات العيد"}, {t:"دفء حلو مثل كأس شوكولاتة ساخنة في ليلة باردة", when:p=>rvHasSeason(p,["winter","autumn"])}],
    oriental:[{t:"دفء غني وعميق، مثل جلسة هادئة في ليلة باردة", when:p=>rvHasSeason(p,["winter"])}, {t:"حضور دافئ وغني يظهر أكثر مع مرور الوقت"}, {t:"غنى دافئ مثل سوق التوابل في المساء"}, {t:"فخامة شرقية مثل جلسة في رياض مزخرف"}],
    woody:[{t:"حضور دافئ وعميق، فيه إحساس بالخشب الأنيق والدفء"}, {t:"طابع خشبي جاف وهادئ، مثل خشب مصقول في بيت هادئ"}, {t:"هدوء خشبي مثل مكتبة قديمة فيها خشب دافئ"}, {t:"دفء جاف ونظيف مثل غابة في الخريف"}],
    heavy:[{t:"حضور عميق وواضح فيه دفء"}, {t:"حضور قوي ودافئ يبقى مدة طويلة"}, {t:"عمق داكن وفخم مثل ليلة هادئة وباردة"}],
  },
  fr: {
    fresh:[{t:"Une sensation fraîche et légère, comme une brise froide un jour d'été", when:p=>rvHasSeason(p,["summer","spring"])}, {t:"Une fraîcheur limpide, comme un matin ensoleillé de bonne heure"}, {t:"Une légèreté fraîche, comme un verre d'eau froide un jour de chaleur"}, {t:"Une sensation légère et apaisante, comme une fenêtre ouverte sur un matin calme"}],
    citrus:[{t:"Un éclat limpide, comme un zeste fraîchement pelé"}, {t:"Un éclat vivant, comme une orange épluchée au soleil du matin"}, {t:"Une fraîcheur acidulée et limpide, comme un verre de jus bien frais"}],
    aquatic:[{t:"Une fraîcheur aquatique, proche de l'air marin un jour de chaleur", when:p=>rvHasFam(p,["marine"])}, {t:"Une fraîcheur ample, comme l'air au bord de l'eau"}, {t:"Une clarté fraîche, comme une vague légère sur le sable"}],
    clean:[{t:"Une sensation de propreté, comme un linge qui sort du soleil"}, {t:"Une sensation pure, comme un savon blanc tout neuf"}, {t:"Une propreté légère, comme une serviette blanche séchée au soleil"}],
    musky:[{t:"Une douceur propre et tiède, comme un tissu doux contre la peau"}, {t:"Une chaleur douce près de la peau, comme une étreinte tranquille"}, {t:"Une douceur veloutée, comme une écharpe légère en fin de journée"}],
    floral:[{t:"Une élégance calme, proche d'un bouquet de fleurs douces dans un lieu raffiné"}, {t:"Une délicatesse florale, comme un matin au jardin au printemps", when:p=>rvHasSeason(p,["spring"])}, {t:"Une douceur florale, comme un petit bouquet posé sur une table"}, {t:"Une sensation florale lumineuse, comme un jardin au matin"}],
    fruity:[{t:"Un caractère lumineux et gai, comme des fruits tout juste coupés"}, {t:"Une douceur enjouée, comme un panier de fruits en été"}, {t:"Une sensation vive et gourmande, comme un jus de fruits frais"}],
    sweet:[{t:"Une chaleur sucrée et crémeuse qui donne une sensation de confort et de calme", when:p=>rvHasSeason(p,["winter","autumn"])}, {t:"Une douceur tiède et réconfortante, comme une pâtisserie qui sort du four", when:p=>rvHasFam(p,["gourmand"])}, {t:"Une douceur tendre, comme les gâteaux d'un jour de fête"}, {t:"Une chaleur sucrée, comme un chocolat chaud par une nuit froide", when:p=>rvHasSeason(p,["winter","autumn"])}],
    oriental:[{t:"Une chaleur riche et profonde, comme une soirée calme par une nuit froide", when:p=>rvHasSeason(p,["winter"])}, {t:"Une présence chaude et riche qui s'affirme avec le temps"}, {t:"Une richesse chaleureuse, comme un souk aux épices en fin de journée"}, {t:"Un luxe oriental, comme une soirée dans un riad décoré"}],
    woody:[{t:"Une présence chaude et profonde, avec l'idée d'un bois élégant"}, {t:"Un boisé sec et calme, comme un bois poli dans une maison tranquille"}, {t:"Un calme boisé, comme une vieille bibliothèque au bois chaleureux"}, {t:"Une chaleur sèche et nette, comme une forêt en automne"}],
    heavy:[{t:"Une présence profonde et nette, avec de la chaleur"}, {t:"Une présence forte et chaude qui dure longtemps"}, {t:"Une profondeur sombre et luxueuse, comme une nuit calme et froide"}],
  },
};
// atmosphere images tied to one of the fragrance's own notes (more precise and more varied than the family alone)
const RV_NOTE_ATMOS = [
  { n:["Oud"], ar:"عمق دافئ ومدخّن، مثل عود يتبخّر في بيت هادئ ليلاً", fr:"Une profondeur chaude et fumée, comme du oud qui brûle doucement dans une maison calme le soir" },
  { n:["Vanilla"], ar:"نعومة دافئة مثل عود فانيليا في كأس حليب ساخن", fr:"Une douceur tiède, comme une gousse de vanille infusée dans un lait chaud" },
  { n:["Coffee"], ar:"دفء محمّص مثل رائحة قهوة طازجة في الصباح", fr:"Une chaleur torréfiée, comme l'odeur d'un café fraîchement moulu le matin" },
  { n:["Cacao","Chocolate"], ar:"حلاوة داكنة وناعمة مثل قطعة شوكولاتة تذوب", fr:"Une douceur sombre et fondante, comme un carré de chocolat qui fond" },
  { n:["Caramel","Brown Sugar"], ar:"حلاوة ذهبية مثل كراميل يُطهى على نار هادئة", fr:"Une douceur dorée, comme un caramel qui cuit à feu doux" },
  { n:["Honey"], ar:"دفء ذهبي مثل عسل طبيعي تحت شمس المساء", fr:"Une chaleur dorée, comme un miel de fleurs sous le soleil de fin de journée" },
  { n:["Tonka Bean"], ar:"دفء ناعم ومحمّص مثل حبوب التونكا مع لمسة من اللوز", fr:"Une chaleur douce et grillée, comme la fève tonka avec un soupçon d'amande" },
  { n:["Dates"], ar:"حلاوة غنية ومألوفة مثل تمر طري مع كأس شاي", fr:"Une douceur riche et familière, comme des dattes fraîches avec un verre de thé" },
  { n:["Praline","Almond","Chestnut"], ar:"حلاوة محمّصة مثل لوز مكرمل خارج من الفرن", fr:"Une gourmandise grillée, comme des amandes caramélisées qui sortent du four" },
  { n:["Rose","White Rose"], ar:"أناقة كلاسيكية مثل وردة طرية مقطوفة في الصباح", fr:"Une élégance classique, comme une rose fraîchement cueillie le matin" },
  { n:["Jasmine"], ar:"نعومة بيضاء ومضيئة مثل ياسمين متفتّح في مساء صيفي", fr:"Une douceur blanche et lumineuse, comme un jasmin ouvert un soir d'été" },
  { n:["Orange Blossom","Neroli"], ar:"إشراقة بيضاء ونقية مثل زهر الليمون في حديقة في الربيع", fr:"Un éclat blanc et pur, comme la fleur d'oranger dans un jardin au printemps" },
  { n:["Tuberose","Gardenia"], ar:"حضور زهري كريمي وواضح، مثل باقة مسك رومي في ليلة دافئة", fr:"Une présence florale crémeuse, comme un bouquet de tubéreuses par une nuit tiède" },
  { n:["Iris","Orris","Violet","Heliotrope"], ar:"نعومة بودرية راقية مثل بودرة في خزانة قديمة", fr:"Une douceur poudrée et raffinée, comme une boîte à poudre dans une vieille commode" },
  { n:["Lavender"], ar:"هدوء عشبي ونظيف مثل حقل لافندر في الصيف", fr:"Un calme aromatique et propre, comme un champ de lavande en été" },
  { n:["Mint"], ar:"برودة منعشة مثل ورقة نعناع طرية مفروكة بين الأصابع", fr:"Une fraîcheur vive, comme une feuille de menthe froissée entre les doigts" },
  { n:["Tea"], ar:"صفاء هادئ مثل كأس شاي خفيف في يوم هادئ", fr:"Une clarté apaisée, comme une tasse de thé léger un jour tranquille" },
  { n:["Sea Notes"], ar:"إحساس بارد ومنعش مثل هواء البحر في الصباح الباكر", fr:"Une sensation fraîche et vivifiante, comme l'air marin au petit matin" },
  { n:["Grapefruit"], ar:"إشراقة منعشة ومرّة قليلاً مثل قطعة جريب فروت باردة", fr:"Un éclat vif et légèrement amer, comme un quartier de pamplemousse bien frais" },
  { n:["Leather"], ar:"حضور جريء وناعم مثل سترة جلدية مستعملة بعناية", fr:"Une présence audacieuse et souple, comme une veste en cuir bien portée" },
  { n:["Tobacco"], ar:"دفء جاف وأنيق مثل أوراق تبغ معلّقة لتجفّ", fr:"Une chaleur sèche et élégante, comme des feuilles de tabac qui sèchent" },
  { n:["Incense"], ar:"هدوء مدخّن مثل بخور في مكان هادئ", fr:"Un calme fumé, comme de l'encens dans un lieu paisible" },
  { n:["Saffron"], ar:"فخامة دافئة مثل خيوط زعفران في طبق المناسبات", fr:"Un luxe chaleureux, comme des filaments de safran dans un plat de fête" },
  { n:["Amber","Labdanum","Styrax","Peru Balsam"], ar:"دفء ذهبي وعميق مثل ضوء شمعة في بيت دافئ", fr:"Une chaleur dorée et profonde, comme la lueur d'une bougie dans une maison chaude" },
  { n:["Patchouli"], ar:"عمق ترابي وداكن مثل تراب مبلّل بعد المطر", fr:"Une profondeur terreuse et sombre, comme la terre mouillée après la pluie" },
  { n:["Sandalwood"], ar:"نعومة خشبية كريمية مثل خشب صندل مصقول", fr:"Une douceur boisée et crémeuse, comme du santal poli" },
  { n:["Cedar"], ar:"خشب جاف ونظيف مثل غابة الأرز في الأطلس", fr:"Un bois sec et net, comme une forêt de cèdres dans l'Atlas" },
  { n:["Vetiver","Java Vetiver"], ar:"خضرة ترابية مثل جذور طرية بعد المطر", fr:"Une verdure terreuse, comme des racines fraîches après la pluie" },
  { n:["Cardamom"], ar:"توابل باردة وأنيقة مثل حبة هيل في كأس قهوة", fr:"Une épice fraîche et élégante, comme une graine de cardamome dans un café" },
  { n:["Cinnamon","Clove","Nutmeg"], ar:"دفء توابلي حلو مثل قرفة في حلويات الشتاء", fr:"Une chaleur épicée et sucrée, comme la cannelle d'un gâteau d'hiver" },
  { n:["Pink Pepper","Pepper","Sichuan Pepper"], ar:"لمسة حارة خفيفة تعطي الحيوية من أول لحظة", fr:"Une pointe poivrée qui donne de l'élan dès le premier instant" },
  { n:["Pineapple","Tropical Fruits"], ar:"حيوية استوائية مثل أناناس مقطّع في يوم حار", fr:"Une énergie tropicale, comme un ananas coupé un jour de chaleur" },
  { n:["Peach","Apricot"], ar:"حلاوة مخملية مثل خوخة ناضجة", fr:"Une douceur veloutée, comme une pêche bien mûre" },
  { n:["Pear"], ar:"انتعاش فاكهي ناعم مثل إجاصة طرية وباردة", fr:"Une fraîcheur fruitée et douce, comme une poire juteuse et fraîche" },
  { n:["Apple","Green Apple"], ar:"قرمشة منعشة مثل تفاحة خضراء باردة", fr:"Un croquant frais, comme une pomme verte bien fraîche" },
  { n:["Red Berries","Raspberry","Strawberry","Black Currant","Blackberry"], ar:"حلاوة حامضة قليلاً مثل توت أحمر مقطوف للتو", fr:"Une douceur acidulée, comme des fruits rouges tout juste cueillis" },
  { n:["White Musk","Musk"], ar:"نعومة نظيفة قريبة من البشرة مثل قميص قطني نظيف", fr:"Une douceur propre, près de la peau, comme une chemise en coton fraîche" },
  { n:["Ambroxan","Ambergris"], ar:"دفء شفاف ومالح قليلاً مثل البشرة بعد يوم في البحر", fr:"Une chaleur transparente et légèrement salée, comme la peau après une journée à la mer" },
];
// which note families may set the atmosphere for each main character of a fragrance
const RV_ATMOS_FIT = {
  fresh:["citrus","marine","green","fruit","aldehyde","mineral"], citrus:["citrus","green","fruit"], aquatic:["marine","citrus","green","mineral"],
  clean:["musk","aldehyde","green","citrus"], musky:["musk","powder","floral","white_floral"], floral:["floral","white_floral","powder","fruit"],
  fruity:["fruit","floral","citrus"], sweet:["gourmand","fruit","powder","floral"], oriental:["resin","spice","gourmand","leather","wood","white_floral"],
  woody:["wood","spice","leather","resin","green"], heavy:["resin","leather","spice","wood","gourmand"],
};
// personal context: only when the fragrance's own data supports the visitor's answer
const RV_CONTEXT = {
  ar: { occasion:{ evening:["يناسب الأجواء الليلية","مناسب جداً للسهرات","مناسب لليالي والخرجات","جميل في المساء","يليق بالسهرات والمناسبات"], dates:["يناسب الأمسيات الخاصة","مناسب للمواعيد","مناسب جداً للأمسيات الهادئة","يليق باللحظات الخاصة","مناسب لمساء هادئ ومميز"],
                   daily:["يناسب النهار والعمل","مناسب للاستعمال اليومي","سهل الاستعمال في النهار","يرافقك يوماً كاملاً دون أن يثقل","مريح للعمل والدراسة"], travel:["يناسب الخرجات والسفر","مناسب للسفر","يرافق الخرجات","مناسب للخرجات والنزهات","يرافقك في السفر بسهولة"], allday:["يناسب مناسبات كثيرة"] },
        season:{ summer:["في الأيام الحارة","في الصيف","عندما يكون الجو حاراً"], spring:["في الربيع"], winter:["في الأيام الباردة","في الشتاء","عندما يبرد الجو"], autumn:["في الخريف"], fall:["في الخريف"], allseasons:["في كل الفصول","طول العام"] },
        impression:{ luxury:"الفخامة", elegant:"الأناقة الهادئة", confident:"الثقة", attractive:"الجاذبية", fresh_imp:"الخفة والراحة", mysterious:"الغموض", firstlook:"حضور واضح من البداية" },
        withImp:["، مع إحساس ب", "، وفيه لمسة من ", " — والإحساس الذي يبقى هو "], general:"الإحساس العام: " },
  fr: { occasion:{ evening:["idéal pour les ambiances du soir","parfait pour les soirées","fait pour les nuits et les sorties","très beau en fin de journée","à sa place lors des soirées et des fêtes"], dates:["idéal pour les soirées à deux","parfait pour un rendez-vous","agréable pour les soirées calmes","fait pour les moments à part","idéal pour une soirée calme et spéciale"],
                   daily:["idéal pour la journée et le travail","facile à porter au quotidien","naturel en journée","agréable toute la journée sans peser","confortable au travail comme en cours"], travel:["idéal pour les sorties et les voyages","parfait en voyage","agréable pour les sorties","parfait pour les balades","un compagnon de voyage facile"], allday:["facile à porter en toute occasion"] },
        season:{ summer:["par temps chaud","en été","quand il fait chaud"], spring:["au printemps"], winter:["par temps froid","en hiver","quand il fait froid"], autumn:["en automne"], fall:["en automne"], allseasons:["en toute saison","toute l'année"] },
        impression:{ luxury:"luxe", elegant:"élégance discrète", confident:"assurance", attractive:"séduction", fresh_imp:"légèreté", mysterious:"mystère", firstlook:"présence affirmée dès le départ" },
        withImp:[", avec une sensation de ", ", avec une touche de ", " — et ce qui reste, c'est une impression de "], general:"Impression générale : " },
};
function rvHasSeason(p, list) { const s = p.season || []; return s.includes("allseasons") || list.some(x => s.includes(x)); }
function rvNoteFams(p) { return [...(p.notes?.top||[]), ...(p.notes?.middle||[]), ...(p.notes?.base||[])].map(n => (RV_NOTES[rvNote(n)]||[])[2]).filter(Boolean); }
function rvHasFam(p, fams) { const f = rvNoteFams(p); return fams.some(x => f.includes(x)); }
function rvSeed(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }

// which note families fit each fragrance character (used only to break ties between note families)
const RV_AFFINITY = { fresh:["citrus","green","marine"], citrus:["citrus"], aquatic:["marine","citrus"], clean:["musk","aldehyde","powder"],
  musky:["musk","powder"], floral:["floral","white_floral","powder"], fruity:["fruit"], sweet:["gourmand","fruit"],
  oriental:["resin","spice","gourmand"], woody:["wood","resin"], heavy:["resin","wood","leather"] };
// one stage sentence from the notes of that layer (max 3 named), texture from their dominant family
function rvStageText(layer, notes, lang, seed, usedTex, character) {
  const isFr = lang === "fr";
  const known = [...new Set((notes || []).map(rvNote).filter(Boolean))];
  if (!known.length) return null;
  const names = known.slice(0, 3).map(n => RV_NOTES[n][isFr ? 1 : 0]);
  const S = RV_STAGE[isFr ? "fr" : "ar"];
  const list = names.length > 1 ? names.slice(0, -1).join(S.sep) + S.and + names[names.length - 1] : names[0];
  const aff = new Set((character || []).flatMap(c => RV_AFFINITY[c] || []));
  const counts = {}; known.forEach((n, i) => { const f = RV_NOTES[n][2]; counts[f] = (counts[f] || 0) + 1 + (i === 0 ? 0.1 : 0); });
  const fams = Object.keys(counts).sort((a, b) => (counts[b] + (aff.has(b) ? 0.5 : 0)) - (counts[a] + (aff.has(a) ? 0.5 : 0)));
  const TEX = RV_TEXTURE[isFr ? "fr" : "ar"];
  // first family (in that order) that still has a texture not used on this page; otherwise the top family
  let pick = "";
  for (const f of fams) { const free = (TEX[f] || []).filter(o => !usedTex.has(o)); if (free.length) { pick = free[seed % free.length]; break; } }
  if (!pick) { const o = TEX[fams[0]] || []; pick = o.length ? o[seed % o.length] : ""; }
  usedTex.add(pick);
  const variants = S[layer];
  return { text: variants[seed % variants.length](list, pick, names.length > 1), fam: fams[0] };
}

// returns { stages:[{label,text}], atmosphere } — stages only when the notes pyramid has at least 2 layers
function rvSensory(p, ans, lang, used) {
  const isFr = lang === "fr";
  const S = RV_STAGE[isFr ? "fr" : "ar"];
  const seed = rvSeed(String(p.id) + p.name);
  const stages = [];
  ["top", "middle", "base"].forEach((layer, i) => {
    const r = rvStageText(layer, p.notes?.[layer], lang, seed + i, used.tex, p.character);
    if (r) stages.push({ layer, label: S.labels[layer], text: r.text, fam: r.fam });
  });
  const F = RV_FLOW[isFr ? "fr" : "ar"];
  const pickFlow = (arr, k) => { const free = (arr || []).filter(x => !used.ctx.has(x)); if (!free.length) return ""; const v = free[(seed + k) % free.length]; used.ctx.add(v); return v; };
  const dir = (a, b) => { const d = (RV_WARMTH[b] ?? 2) - (RV_WARMTH[a] ?? 2); return d > 0 ? "up" : d < 0 ? "down" : "same"; };
  if (stages.length >= 2) stages.forEach((st, k) => {
    const extra = k === 0 ? pickFlow(F.open[st.fam], k)
      : pickFlow((k === stages.length - 1 && st.layer === "base" ? F.end : F.mid)[dir(stages[k - 1].fam, st.fam)], k);
    if (extra) st.text += " " + extra;
  });
  // atmosphere: first family of the fragrance that has an image supported by its own data, not used yet on this page
  const A = RV_ATMOS[isFr ? "fr" : "ar"];
  let image = null;
  // first an image tied to one of its own notes (heart and base first: they last), then one for its family
  const own = [...(p.notes?.middle || []), ...(p.notes?.base || []), ...(p.notes?.top || [])].map(rvNote).filter(Boolean);
  // only notes that belong with its main character: a fresh perfume is not described by the amber in its base
  // (its first family decides; the second one only when the first finds nothing)
  for (const c of (p.character || []).slice(0, 2)) {
    const fits = RV_ATMOS_FIT[c] || [];
    const byNote = RV_NOTE_ATMOS.filter(g => g.n.some(n => own.includes(n)) && fits.includes((RV_NOTES[g.n[0]] || [])[2]))
      .map(g => isFr ? g.fr : g.ar).filter(t => !used.atmos.has(t));
    if (byNote.length) { image = byNote[seed % byNote.length]; break; }
  }
  if (!image) for (const fam of (p.character || [])) {
    const cands = (A[fam] || []).filter(c => (!c.when || c.when(p)) && !used.atmos.has(c.t));
    if (cands.length) { image = cands[seed % cands.length].t; break; }
  }
  if (image) used.atmos.add(image);
  const C = RV_CONTEXT[isFr ? "fr" : "ar"];
  const occOk = ans.occasion && ((p.occasion || []).includes(ans.occasion) || (p.occasion || []).includes(mapOccasion(ans.occasion)));
  const seaOk = ans.season && rvHasSeason(p, [ans.season]);
  // pick a phrasing not yet used on this page, so the three cards do not repeat the same line
  const pickFree = (arr) => { if (!arr || !arr.length) return null; const free = arr.filter(x => !used.ctx.has(x)); const v = (free.length ? free : arr)[seed % (free.length || arr.length)]; used.ctx.add(v); return v; };
  const ctx = [occOk ? pickFree(C.occasion[ans.occasion]) : null, seaOk ? pickFree(C.season[(p.season||[]).includes(ans.season) ? ans.season : "allseasons"]) : null].filter(Boolean).join(" ");
  const impOk = ans.impression && C.impression[ans.impression] && autoImpressions(p.character, p.occasion).includes(ans.impression);
  let atmosphere = image || "";
  if (ctx) atmosphere = atmosphere ? atmosphere + (isFr ? " — " : "، ") + ctx : C.general + ctx;
  if (impOk) atmosphere = ((atmosphere || C.general.trim()) + C.withImp[seed % C.withImp.length] + C.impression[ans.impression]).replace(/ de ([aeiouéèêh])/gi, " d'$1");
  if (atmosphere) atmosphere += ".";
  return { stages: stages.length >= 2 ? stages : [], single: stages.length === 1 ? stages[0].text : null, atmosphere };
}

function RVSensory({ p, ans, lang, used }) {
  const s = rvSensory(p, ans, lang, used);
  if (!s.stages.length && !s.single && !s.atmosphere) return null;
  return (
    <section className="ffr-sense" aria-label={lang === "fr" ? "Imaginez le parfum" : "تخيّل الرائحة"}>
      <h4>{lang === "fr" ? "🌸 Imaginez le parfum" : "🌸 تخيّل الرائحة"}</h4>
      {s.stages.length > 0 && (
        <ol className="ffr-timeline">
          {s.stages.map((st, i) => <li key={i}><span className="ffr-stage">{st.label}</span><p>{st.text}</p></li>)}
        </ol>
      )}
      {s.single && <p className="ffr-sense-text">{s.single}</p>}
      {s.atmosphere && <p className="ffr-atmos">{s.atmosphere}</p>}
    </section>
  );
}

// Through a store link (?store=…) the card speaks for that one store: «available here» and a direct way to order,
// instead of the «فين تلقاه؟» list (which would list only this store anyway).
function RVStoreActions({ p, lang, ans }) {
  const store = window.__FF_STORE__;
  const all = rvStores(p);
  const s = all.find(x => x.storeId === store.id) || all[0];
  // the purchase the engine chose for this budget is selected; its type's sizes come first
  const mode = (ans && ans.sizeType) || CONFIG.DEFAULT_SIZE || "full";
  const bud = ans && ans.budget && ans.budget !== "any" ? (calcDynamicBudget(mode, "ar", ans.world) || []).find(b => b.v === ans.budget) : null;
  const cap = budgetCap(bud);
  const best = bestOffer(p, mode, cap);
  const want = best ? best.type : (mode === "decant" ? "decant" : "full");
  const raw = (s && Array.isArray(s.variants)) ? s.variants : [];
  const sizes = [...raw.filter(v => v.type === want), ...raw.filter(v => v.type !== want)];
  const bestIdx = best ? Math.max(0, sizes.findIndex(v => v.type === best.type && v.size === best.size && Number(v.price) === Number(best.price))) : 0;
  // «ما مهمش» and the bottle is above the budget: say why a decant is proposed
  const bottleOver = mode === "any" && best && best.type === "decant" && Number.isFinite(cap) && raw.some(v => v.type === "full");
  const [pick, setPick] = useState(bestIdx);
  if (!s) return null;
  const fr = lang === "fr";
  const chosen = sizes[pick] || null;
  const TYPE = { decant: fr ? "Décante" : "ديكونط", full: fr ? "Flacon" : "قنينة كاملة" };
  // the size the visitor chose goes with the click (recorded with the event, for the store's statistics)
  const track = (event) => window.track && window.track(event, { perfume: p.name, pid: p.id, price: chosen ? chosen.price : (s.price || p.price),
    store: s.name || store.name, ...(chosen ? { size: chosen.size, size_type: chosen.type } : {}) });
  const fmt = (s.formats || []).map(f => f === "decant" ? (fr ? "Décante" : "ديكونط") : (fr ? "Flacon complet" : "قنينة كاملة"));
  // WhatsApp message with the chosen size and its price (the demo store keeps its own message)
  let wa = s.whatsapp;
  if (wa && chosen && store.id !== "demo") {
    const what = `${p.brand ? p.brand + " " : ""}${p.name} — ${TYPE[chosen.type]} ${chosen.size} — ${chosen.price} ${fr ? "DH" : "درهم"}`;
    const text = fr ? `Bonjour, j'ai fait votre quiz parfum et je voudrais : ${what}. Est-ce disponible ?`
      : `السلام عليكم، أجريت اختبار العطور عندكم وأريد: ${what}. هل هو متوفر؟`;
    wa = wa.split("?")[0] + "?text=" + encodeURIComponent(text);
  }
  return (
    <div className="ffr-instore">
      <p className="ffr-instore-badge">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
        <span>{fr ? "Disponible chez " : "متوفر عند "}<b>{store.name}</b>{fmt.length ? <small> · {fmt.join(" · ")}</small> : null}</span>
      </p>
      {bottleOver ? <p className="ffr-size-note">{fr ? `Le flacon dépasse votre budget : voici le parfum en décante, dans votre budget.` : `القنينة فوق ميزانيتك، لكنه متوفر كديكونط ضمنها 👇`}</p> : null}
      {sizes.length ? (
        <fieldset className="ffr-sizes">
          <legend>{fr ? "Choisissez la taille" : "اختر الحجم"}</legend>
          <div className="ffr-sizes-list">
            {sizes.map((v, i) => (
              <label key={v.type + v.size} className={"ffr-size" + (i === pick ? " is-on" : "")}>
                <input type="radio" name={"ffr-size-" + String(p.id).replace(/[^\w-]/g, "")} checked={i === pick} onChange={() => setPick(i)} />
                <span className="ffr-size-name">{v.type === "decant" ? (fr ? "Décante " : "ديكونط ") : (fr ? "Flacon " : "قنينة ")}<b dir="ltr">{v.size}</b></span>
                <span className="ffr-size-price"><b>{v.price}</b> {fr ? "DH" : "درهم"}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <div className="ffr-instore-actions">
        {wa ? <a className="ffr-btn ffr-instore-wa" href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click")}>
          {chosen ? (fr ? `💬 Commander ${chosen.size} sur WhatsApp` : `💬 اطلب ${chosen.size} عبر الواتساب`) : (fr ? "💬 Commander sur WhatsApp" : "💬 اطلبه عبر الواتساب")}</a> : null}
        {s.page ? <a className="ffr-btn ffr-btn-ghost" href={s.page} target="_blank" rel="noopener noreferrer" onClick={() => track("buy_click")}>{fr ? "Voir sur notre site" : "اعرضه في موقعنا"}</a> : null}
      </div>
    </div>
  );
}

function NearAsk({ ans, lang, persName, summary, pickLabel }) {
  const store = window.__FF_STORE__;
  if (!store || !store.whatsapp) return null;
  const fr = lang === "fr";
  const budget = ans.budget && ans.budget !== "any" ? pickLabel("budget") : null;
  const lines = fr
    ? ["Bonjour, j'ai fait votre quiz parfum" + (persName ? " — ma signature : " + persName : "") + ".",
       "Aucun parfum ne réunissait tous mes choix : " + summary.join(" · ") + (budget ? " — budget : " + budget : "") + ".",
       "Que me conseillez-vous ?"]
    : ["السلام عليكم، أجريت اختبار العطور عندكم" + (persName ? " وظهرت لي البصمة: " + persName : "") + ".",
       "لم أجد عطراً يجمع كل شيء، هذه اختياراتي: " + summary.join(" · ") + (budget ? " — الميزانية: " + budget : "") + ".",
       "بماذا تنصحونني؟"];
  const href = store.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  return (
    <aside className="ffr-ask">
      <p className="ffr-ask-title">{fr ? "💬 Besoin d'un conseil ?" : "💬 تريد نصيحة؟"}</p>
      <p>{fr ? "Écrivez à " + store.name + " sur WhatsApp : le message se remplit avec vos choix." : "سول " + store.name + " عبر الواتساب، وتُكتب الرسالة تلقائياً باختياراتك."}</p>
      <a className="ffr-btn ffr-instore-wa" href={href} target="_blank" rel="noopener noreferrer"
        onClick={() => window.track && window.track("near_whatsapp_click", { character: ans.character, impression: ans.impression, store: store.name })}>
        {fr ? "Écrire à " + store.name + " sur WhatsApp" : "سول " + store.name + " عبر الواتساب"}
      </a>
    </aside>
  );
}

const NEAR_RANK = {
  ar: ["الأقرب لذوقك", "اختيار قريب من ذوقك", "اختيار آخر قريب من ذوقك"],
  fr: ["Le plus proche de vos goûts", "Un choix proche de vos goûts", "Un autre choix proche de vos goûts"],
};
function RVCard({ p, ans, lang, rank, used, peers, near }) {
  const L = rvL(lang);
  const gaps = near ? nearGaps(p, ans, lang) : [];
  const featured = rank === 1;
  const reasons = rvDistinct(p, peers || [], ans, lang);
  const why = generateWhyChosen(p, ans, p.slotType || "best", lang);
  return (
    <article className={"ffr-card" + (featured ? " ffr-featured" : "")} id={"ffr-card-" + rank} tabIndex={-1} aria-label={"#" + rank + " " + p.name}>
      <div className="ffr-body">
        <p className="ffr-kicker">
          {near ? NEAR_RANK[lang === "fr" ? "fr" : "ar"][rank - 1] : ((L.rankLine && L.rankLine[rank - 1]) || (featured ? L.featured : L.alt))}
          {p.sponsored ? <span className="ffr-sponsored">{L.sponsored}</span> : null}
        </p>
        {gaps.length ? <ul className="ffr-gaps">{gaps.map(g => <li key={g}>{g}</li>)}</ul> : null}
        <div className="ffr-head">
          <span className="ffr-thumb"><img src={p.image} alt="" loading="lazy" onError={e => { e.currentTarget.style.visibility = "hidden"; }}/></span>
          <div className="ffr-names">
            <p className="ffr-brand">{p.brand}</p>
            <h3 className="ffr-name">{p.name}</h3>
          </div>
        </div>
        <RVFacts p={p} L={L} ans={ans} lang={lang}/>
        {reasons.length > 0 && (
          <div className="ffr-why">
            <h4>{L.why}</h4>
            <ul>{reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
            {featured && why ? <p className="ffr-why-text">{why}</p> : null}
          </div>
        )}
        <RVSensory p={p} ans={ans} lang={lang} used={used}/>
        {window.__FF_STORE__ ? <RVStoreActions p={p} lang={lang} ans={ans}/> : <RVStores p={p} L={L} lang={lang}/>}
        {/* through a store link, WhatsApp is the action: no «شوف العطر» to a RihaFlow page */}
        {window.__FF_STORE__ ? null : <div className="ffr-actions">
          <a className={"ffr-btn" + (featured ? "" : " ffr-btn-ghost")} href={"#f-" + encodeURIComponent(p.id)}>{L.view}</a>
          {/* no price on the results page: prices are on the fragrance page, store by store */}
        </div>}
      </div>
    </article>
  );
}

// RihaFlow fingerprint: nested arches. `done`/`total` turn it into the quiz progress.
function ffArches(n) {
  const step = n > 1 ? Math.min(6, 42 / (n - 1)) : 6;
  return Array.from({ length: n }, (_, k) => {
    const r = 5 + step * k, right = 118 - k * 1.6;
    return `M${50 - r} 118V64A${r} ${r} 0 0 1 ${50 + r} 64V${right}`;
  });
}
function FFPrint({ className, total = 8, done = null }) {
  const arches = ffArches(total);
  return (
    <svg className={className} viewBox="0 0 100 120" aria-hidden="true" focusable="false">
      {arches.map((d, k) => (
        <path key={k} d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
          className={done === null ? undefined : k < done ? "is-done" : k === done ? "is-now" : "is-next"}/>
      ))}
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════
//  NEAR RESULTS — when no fragrance passes every answer, loosen ONE kind of condition at a time
//  (budget, then season, occasion, world, then together) and say on each fragrance what does not match.
//  The engine itself (scoreP / getResults) is unchanged: it simply runs again on the loosened answers.
// ═══════════════════════════════════════════════════════════════
function nearResults(na) {
  const tries = [
    ["budget",   { budget: "any" }],
    ["season",   { season: "allseasons" }],
    ["occasion", { occasion: "allday" }],
    ["world",    { world: "any" }],
    ["mixed",    { budget: "any", season: "allseasons", occasion: "allday" }],
    ["mixed",    { budget: "any", season: "allseasons", occasion: "allday", world: "any" }],
  ];
  for (const [reason, loosen] of tries) {
    if (Object.keys(loosen).every(k => !na[k] || na[k] === loosen[k])) continue; // nothing to loosen
    const res = getResults({ ...na, ...loosen });
    if (res.main.length) return { res, reason };
  }
  return null;
}
// what a near fragrance does not match, in the visitor's words (only facts from the fragrance's own data)
function nearGaps(p, ans, lang) {
  const fr = lang === "fr", L = rvL(lang), out = [];
  const want = CHARACTER_SUBTAGS[ans.character] || [ans.character];
  const pc = p.character || [];
  if (ans.character && pc.length && !pc.some(c => c === ans.character || (want.includes(c) && c !== "fresh" && c !== "oriental"))) {
    const names = rvUniq(pc.slice(0, 2).map(c => L.family[c]).filter(Boolean));
    if (names.length) out.push((fr ? "Famille : " : "عائلة أخرى: ") + names.join(fr ? ", " : " و"));
  }
  if (ans.budget && ans.budget !== "any") {
    const sizeType = ans.sizeType || CONFIG.DEFAULT_SIZE || "full";
    const bud = (calcDynamicBudget(sizeType, "ar", ans.world) || []).find(b => b.v === ans.budget);
    const price = priceFor(p, sizeType);
    if (bud && price >= bud.maxEx) out.push(fr ? "Un peu au-dessus de votre budget" : "فوق ميزانيتك قليلاً");
    else if (bud && price < bud.min) out.push(fr ? "En dessous de votre budget" : "أقل من ميزانيتك");
  }
  const ps = p.season || [];
  if (ans.season && ans.season !== "allseasons" && ps.length && !ps.includes("allseasons") && !ps.includes(ans.season)) {
    const names = rvUniq(ps.map(x => L.season[x]).filter(Boolean));
    if (names.length) out.push((fr ? "Plutôt pour : " : "مناسب أكثر لـ") + names.join(fr ? ", " : " و"));
  }
  const po = p.occasion || [];
  if (ans.occasion && ans.occasion !== "allday" && po.length && !po.includes("allday") && !po.includes(ans.occasion)) {
    const names = rvUniq(po.map(x => L.occasion[x]).filter(Boolean));
    if (names.length) out.push((fr ? "Plutôt pour : " : "مناسب أكثر لـ") + names.join(fr ? ", " : " و"));
  }
  if (ans.world && ans.world !== "any" && worldOf(p) !== ans.world) out.push(fr ? "D'un autre univers de parfums" : "من نوع عطور آخر");
  return out;
}

// one photo per fragrance signature (keyed by its French name, which stays stable)
const SIG_IMG = {
  "Le Doux Velouté":"doux-veloute", "Le Fruité Séduisant":"fruite-seduisant", "L'Âme Marine":"ame-marine",
  "Le Floral Envoûtant":"floral-envoutant", "Le Mystérieux Envoûtant":"mysterieux-envoutant", "Le Doux Ensorcelant":"doux-ensorcelant",
  "Le Luxueux Moderne":"luxueux-moderne", "L'Élégant Raffiné":"elegant-raffine", "L'Élégant Confiant":"elegant-raffine",
  "L'Explorateur Élégant":"explorateur-elegant", "Le Frais Dynamique":"frais-dynamique", "Le Frais Élégant":"frais-elegant",
  "Le Romantique Séduisant":"romantique-seduisant", "Le Raffiné Marquant":"raffine-marquant", "Le Noble Classique":"noble-classique",
  "Le Luxueux Classique":"luxueux-classique", "L'Envoûtant Luxueux":"envoutant-luxueux", "Le Royal Somptueux":"royal-somptueux",
};
const SIG_CARD = {
  "Le Doux Velouté":        ["light", "نعومة دافئة وحسية تترك أثراً لا يُنسى."],
  "Le Fruité Séduisant":    ["light", "حلاوة الفواكه الناضجة التي تثير الإعجاب."],
  "L'Âme Marine":           ["light", "انتعاش البحر ونسماته المنعشة."],
  "Le Floral Envoûtant":    ["light", "أزهار آسرة تنبض بالرقة والأناقة."],
  "Le Mystérieux Envoûtant":["dark",  "مزيج من الغموض والعمق الذي يثير الفضول."],
  "Le Doux Ensorcelant":    ["light", "دفء الفانيليا والحلاوة التي تأسر الحواس."],
  "Le Luxueux Moderne":     ["dark",  "فخامة بلمسة عصرية تجمع بين القوة والأناقة."],
  "L'Élégant Raffiné":      ["light", "بسيط ومتوازن بكل تفاصيله."],
  "L'Élégant Confiant":     ["light", "بسيط ومتوازن بكل تفاصيله."],
  "L'Explorateur Élégant":  ["dark",  "روح المغامرة براحة وأناقة طبيعية."],
  "Le Frais Dynamique":     ["light", "طاقة وانتعاش في كل لحظة."],
  "Le Frais Élégant":       ["light", "انتعاش نقي بلمسة من الأناقة."],
  "Le Romantique Séduisant":["light", "حب وشغف في كل نفحة."],
  "Le Raffiné Marquant":    ["light", "أثر قوي وحضور لا يُنسى."],
  "Le Noble Classique":     ["dark",  "أناقة خالدة بأسلوب كلاسيكي."],
  "Le Luxueux Classique":   ["dark",  "فخامة أصيلة تدوم عبر الزمن."],
  "L'Envoûtant Luxueux":    ["dark",  "عمق ودفء يأسر الحواس."],
  "Le Royal Somptueux":     ["dark",  "فخامة مهيبة تليق بالمميزين."],
};
const sigImg = (pers) => pers && SIG_IMG[pers.fr] ? "/images/signatures/sig-" + SIG_IMG[pers.fr] + ".webp" : null;

function ResultsPage({ res, pers, ans, lang, t, questions, reset, favPicked, pickFavorite, personaFeedback, setPersonaFeedback, near }) {
  const L = rvL(lang);
  // summary of the user's answers, using the quiz's own option labels
  const pickLabel = (id) => {
    const q = (questions || []).find(q => q.id === id);
    const o = q && (q.opts || []).find(o => String(o.v) === String(ans[id]));
    return o ? o.l : null;
  };
  // the visitor's profile, built only from their own answers (short labels; season keeps the quiz wording)
  const summary = rvUniq([
    ans.gender ? (L.gender[ans.gender] || pickLabel("gender")) : null,
    ans.character ? (L.family[ans.character] || pickLabel("character")) : null,
    ans.impression ? (L.vibe[ans.impression] || pickLabel("impression")) : null,
    ans.world && ans.world !== "any" ? pickLabel("world") : null,
    ans.occasion ? (L.occasion[ans.occasion] || pickLabel("occasion")) : null,
    ans.season ? (ans.season === "allseasons" ? L.season.allseasons : pickLabel("season")) : null,
  ].filter(Boolean));
  const topPct = res.main[0]?._pct ?? 100;
  const more = rvMoreLikeThis(res, ans, 6);
  const used = { tex: new Set(), atmos: new Set(), ctx: new Set() };
  const persName = pers && (lang === "fr" ? pers.fr :
    ans.gender === "men" && pers.ar_male ? pers.ar_male : ans.gender === "women" && pers.ar_female ? pers.ar_female : pers.ar);
  const persDesc = pers && (lang === "fr" ? (pers.desc_fr || pers.desc) :
    ans.gender === "men" && pers.desc_male ? pers.desc_male : ans.gender === "women" && pers.desc_female ? pers.desc_female : pers.desc);

  const feedback = (v) => {
    setPersonaFeedback(v);
    window.track && window.track("persona_feedback", { character: ans.character, impression: ans.impression, perfume: v });
  };

  return (
    <section className="ffr" aria-labelledby="ffr-title">
      {/* 1. the fragrance signature (the existing persona result, shown first) */}
      {ans.isGift === "gift" ? (
        <aside className="ffr-sig" aria-label={t.giftPersona}>
          <FFPrint className="ffr-sig-fp"/>
          <p className="ffr-sig-kicker">🎁</p>
          <h2 className="ffr-sig-name">{t.giftPersona}</h2>
          <p className="ffr-sig-desc">{t.giftPersonaSub}</p>
        </aside>
      ) : pers && (
        sigImg(pers) ? (<>
        <aside className={"ffr-sig has-img tone-" + ((SIG_CARD[pers.fr] || [])[0] || "dark")} aria-labelledby="ffr-sig-name">
          <span className="ffr-sig-bg" aria-hidden="true"><img src={sigImg(pers)} alt="" decoding="async"/></span>
          <div className="ffr-sig-head">
            <p className="ffr-sig-kicker">✨ {t.personaLabel}</p>
            {lang !== "fr" && pers.fr ? <p className="ffr-sig-latin" lang="fr" dir="ltr">{pers.fr}</p> : null}
            <span className="ffr-sig-rule" aria-hidden="true"></span>
            <h2 className="ffr-sig-name" id="ffr-sig-name">{persName}</h2>
            {lang !== "fr" && (SIG_CARD[pers.fr] || [])[1] ? <p className="ffr-sig-tag">{SIG_CARD[pers.fr][1]}</p> : null}
          </div>
          <div className="ffr-sig-foot">
            <div className="ffr-feedback">
              {personaFeedback === null ? (
                <>
                  <span>{lang === "fr" ? "Cette signature vous ressemble ?" : "هل تشبهك هذه البصمة؟"}</span>
                  <button type="button" aria-label={lang === "fr" ? "Oui" : "إيه"} onClick={() => feedback("yes")}>👍</button>
                  <button type="button" aria-label={lang === "fr" ? "Non" : "لا"} onClick={() => feedback("no")}>👎</button>
                </>
              ) : <span>{lang === "fr" ? "Merci pour votre retour 🙏" : "شكراً على رأيك 🙏"}</span>}
            </div>
            <ShareResult name={persName} latin={lang === "fr" ? "" : pers.fr} icon={pers.icon} desc={persDesc} lang={lang}
              img={sigImg(pers)} tone={(SIG_CARD[pers.fr] || [])[0]} tagline={lang !== "fr" ? (SIG_CARD[pers.fr] || [])[1] : ""}/>
          </div>
        </aside>
        {persDesc ? <blockquote className="ffr-sig-about">{persDesc}</blockquote> : null}
        </>) : (
        <aside className="ffr-sig" aria-labelledby="ffr-sig-name">
          <FFPrint className="ffr-sig-fp"/>
          <p className="ffr-sig-kicker">✨ {t.personaLabel}</p>
          <h2 className="ffr-sig-name" id="ffr-sig-name">{persName} {pers.icon ? <span className="ffr-sig-icon" aria-hidden="true">{pers.icon}</span> : null}</h2>
          {lang !== "fr" && pers.fr ? <p className="ffr-sig-latin" lang="fr" dir="ltr">{pers.fr}</p> : null}
          {persDesc ? <blockquote className="ffr-sig-desc">{persDesc}</blockquote> : null}
          <div className="ffr-feedback">
            {personaFeedback === null ? (
              <>
                <span>{lang === "fr" ? "Cette signature vous ressemble ?" : "هل تشبهك هذه البصمة؟"}</span>
                <button type="button" aria-label={lang === "fr" ? "Oui" : "إيه"} onClick={() => feedback("yes")}>👍</button>
                <button type="button" aria-label={lang === "fr" ? "Non" : "لا"} onClick={() => feedback("no")}>👎</button>
              </>
            ) : <span>{lang === "fr" ? "Merci pour votre retour 🙏" : "شكراً على رأيك 🙏"}</span>}
          </div>
          <ShareResult name={persName} latin={lang === "fr" ? "" : pers.fr} icon={pers.icon} desc={persDesc} lang={lang}/>
        </aside>
        )
      )}


      {/* 2. the fragrances, with the visitor's choices shown once */}
      {near ? (
      <header className="ffr-header">
        <h2 id="ffr-title">{res.main.length
          ? (lang === "fr" ? "Des parfums proches de vos goûts" : "وجدنا لك عطوراً قريبة من ذوقك")
          : (lang === "fr" ? "Aucun parfum proche de vos choix pour le moment" : "لم نجد أي عطر قريب من اختياراتك حالياً")}</h2>
        <p>{res.main.length
          ? (lang === "fr" ? "Aucun parfum ne réunit exactement tous vos choix pour le moment, mais voici les plus proches." : "لا يوجد حالياً عطر يجمع كل اختياراتك بالضبط، لكن هذه الأقرب إليك.")
          : (window.__FF_STORE__ && window.__FF_STORE__.whatsapp
              ? (lang === "fr" ? "Écrivez-nous : nous vous proposerons ce qui vous ressemble le plus." : "راسلنا، وسنقترح عليك ما يشبه ذوقك أكثر.")
              : (lang === "fr" ? "Essayez de changer le budget ou la saison." : "جرّب تغيير الميزانية أو الموسم."))}</p>
        {summary.length > 0 && (
          <ul className="ffr-profile" aria-label={L.profileSub}>{summary.map(s => <li key={s}>{s}</li>)}</ul>
        )}
      </header>
      ) : (
      <header className="ffr-header">
        <h2 id="ffr-title">{window.__FF_STORE__ ? (lang === "fr" ? "Notre sélection pour vous chez " : "اخترنا لك من ") + window.__FF_STORE__.name : L.title}</h2>
        <p>{L.profileSub}</p>
        {summary.length > 0 && (
          <ul className="ffr-profile" aria-label={L.profileSub}>{summary.map(s => <li key={s}>{s}</li>)}</ul>
        )}
        <p className="ffr-profile-note">{L.profileNote}</p>
      </header>
      )}

      {!near && res.main.length === 1 && topPct < 80 && (
        <p className="ffr-note">{lang === "fr" ? "Un seul parfum correspond à vos critères." : "وجدنا عطراً واحداً فقط قريباً من اختياراتك."}</p>
      )}
      {!near && topPct >= 80 && topPct < 90 && (
        <p className="ffr-note">{lang === "fr" ? "Résultats limités — ajustez certains critères pour plus d'options." : "النتائج محدودة — جرّب تعديل بعض الشروط لتظهر اقتراحات أكثر."}</p>
      )}

      {/* 3a. the three fragrances side by side, in order (#1 first = on the right in Arabic) — tap one to jump to its card */}
      {!near && res.main.length > 1 && (
        <ol className={"ffr-podium ffr-podium-n" + res.main.length} aria-label={L.top3}>
          {res.main.map((p, i) => (
            <li key={p.id} className={i === 0 ? "is-first" : undefined}>
              <button type="button" className="ffr-pod" aria-label={"#" + (i + 1) + " " + p.brand + " " + p.name + (L.rankLine && L.rankLine[i] ? " · " + L.rankLine[i] : "")}
                onClick={() => {
                  const el = document.getElementById("ffr-card-" + (i + 1));
                  if (!el) return;
                  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                  el.focus({ preventScroll: true });
                }}>
                <span className="ffr-pod-rank">{["🥇", "🥈", "🥉"][i] || "#" + (i + 1)}</span>
                <span className="ffr-pod-img">
                  <img src={p.image} alt="" loading={i === 0 ? "eager" : "lazy"} onError={e => { e.currentTarget.style.visibility = "hidden"; }}/>
                </span>
                <span className="ffr-pod-brand">{p.brand}</span>
                <span className="ffr-pod-name">{p.name}</span>
                {L.rankLine && L.rankLine[i] ? <span className="ffr-pod-label">{L.rankLine[i]}</span> : null}
                <svg className="ffr-pod-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
            </li>
          ))}
        </ol>
      )}

      {/* 3b. one card per fragrance, #1 → #2 → #3: why, imagine the scent, where to find it */}
      <div className={"ffr-top3 ffr-top3-n" + res.main.length}>
        {res.main.map((p, i) => <RVCard key={p.id} p={p} ans={ans} lang={lang} rank={i + 1} used={used} peers={res.main.filter(x => x.id !== p.id)} near={!!near}/>)}
      </div>

      {near ? <NearAsk ans={ans} lang={lang} persName={persName} summary={summary} pickLabel={pickLabel}/> : null}

      {res.main.length > 0 && more.length > 0 && (
        <section className="ffr-more" aria-labelledby="ffr-more-title">
          <h3 id="ffr-more-title">{L.more}</h3>
          <ul>
            {more.map(p => (
              <li key={p.id}>
                <a href={"#f-" + encodeURIComponent(p.id)}>
                  <img src={p.image} alt="" loading="lazy" width="172" height="119"/>
                  <span className="ffr-brand">{p.brand}</span>
                  <span className="ffr-more-name">{p.name}</span>
                  <span className="ffr-more-fam">{rvJoin(L.family, (p.character || []).slice(0, 2)).join(" · ")}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!near && res.main.length > 0 && (
        <aside className="ffr-fav">
          {!favPicked ? (
            <>
              <p>{t.favoriteQ}</p>
              <div>
                {res.main.map((p, i) => (
                  <button type="button" key={p.id} onClick={() => pickFavorite(p)}><span>#{i + 1}</span> {p.name}</button>
                ))}
              </div>
            </>
          ) : <p>{t.favoriteThanks} {t.favoriteSubthanks}</p>}
        </aside>
      )}

      <div className="ffr-end">
        <button type="button" className="ffr-btn" onClick={reset}>{L.retry}</button>
        {window.__FF_STORE__ ? null : <a className="ffr-btn ffr-btn-ghost" href="#fragrances">{L.all}</a>}
      </div>
      <p className="ffr-disclaimer">
        {lang === "fr"
          ? "Ces recommandations sont basées sur vos réponses. L'expérience finale reste personnelle."
          : "التوصيات مبنية على اختياراتك وتفضيلاتك العطرية، وقد تختلف التجربة النهائية حسب الذوق الشخصي."}
      </p>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
//  PERSONA («بصمتك العطرية») — built from the answers only.
//  Moved here unchanged from the quiz's answer handler so the homepage example can use the very same code.
// ═══════════════════════════════════════════════════════════════
function buildPersona(na) {
    const char = mapCharacter(na.character||"heavy");
    const occ = mapOccasion(na.occasion||"daily"); // fallback daily مش evening
    const pKey = `${na.character||char}-${occ}`;
    // ── الشخصية تتحدد من PERSONA_LOOKUP أولاً ──────────────
    // character + occasion + impression هما المحددون
    const imp = na.impression || "";
    const impKey = na.impression;
    const naChar = na.character || char;
    const isDaily = occ === "daily" || occ === "travel";

    // وصف ديناميكي — العائلة العطرية × الانطباع
    const CHAR_IMP_DESC = {
      // منعش
      "fresh-confident":  "تميل/ين للعطور المنعشة الواثقة التي تعكس شخصيتك النشيطة والقوية — انتعاش بحضور واضح.",
      "fresh-attractive": "تميل/ين للعطور المنعشة الجذابة التي تمنح كاريزما طبيعية — منعش يلفت الأنظار بأناقة.",
      "fresh-elegant":    "تميل/ين للعطور المنعشة الراقية الهادئة — انتعاش يعكس رقيك دون مبالغة.",
      "fresh-luxury":     "تميل/ين للعطور المنعشة الفاخرة التي تجمع الخفة والراقي في آن واحد.",
      "fresh-longlast":   "تميل/ين للعطور المنعشة التي تترك أثراً خفياً يدوم — انتعاش يرافقك طوال اليوم.",
      "fresh-firstlook":  "تريد/ين عطراً منعشاً يصنع انطباعاً أولاً لا يُنسى — حيوية تلفت الأنظار فوراً.",
      "fresh-fresh_imp":  "تفضل/ين الإحساس بالانتعاش والنظافة طوال اليوم — عطر خفيف يرافقك في كل مكان.",
      // نظيف/مسكي
      "clean-confident":  "تميل/ين للعطور النظيفة المسكية الواثقة — نقاء يعكس شخصيتك المتزنة والواثقة.",
      "clean-attractive": "تميل/ين للعطور المسكية الجذابة التي تمنح جاذبية طبيعية هادئة — ناعم يسحر من حولك.",
      "clean-elegant":    "تميل/ين للعطور النظيفة الراقية التي تعكس الأناقة الهادئة — عطر يُعبّر عن رقيك دون مبالغة.",
      "clean-luxury":     "تميل/ين للعطور المسكية الفاخرة التي تجمع النقاء والثراء في توازن مثالي.",
      "clean-longlast":   "تميل/ين للعطور المسكية الناعمة التي تترك أثراً هادئاً يدوم — نقاء يبقى معك ساعات.",
      "clean-fresh_imp":  "تفضل/ين الإحساس بالنظافة والنقاء طوال اليوم — مسك ناعم خفيف كالحرير.",
      // زهري
      "floral-confident": "تميل/ين للعطور الزهرية التي تجمع الرقة والحضور القوي — زهري راقٍ يترك انطباعاً واثقاً.",
      "floral-attractive":"تميل/ين للعطور الزهرية الجذابة التي تمنح جاذبية طبيعية — رومانسي يلفت الأنظار.",
      "floral-elegant":   "تميل/ين للعطور الزهرية الراقية الأنيقة — عطري يعكس ذوقاً رفيعاً وأناقة طبيعية.",
      "floral-luxury":    "تميل/ين للعطور الزهرية الفاخرة التي تجمع بين الرقة والثراء — زهري راقٍ لا يمر مرور الكرام.",
      "floral-longlast":  "تميل/ين للعطور الزهرية التي تترك أثراً رومانسياً يدوم — زهري يبقى في الذاكرة.",
      "floral-firstlook": "تريد/ين عطراً زهرياً يصنع انطباعاً أولاً لا يُنسى — رومانسي يسحر من أول لقاء.",
      // خشبي
      "woody-confident":  "تميل/ين للعطور الخشبية الواثقة التي تعكس القوة والوقار — حضور نبيل لا يُنسى.",
      "woody-attractive": "تميل/ين للعطور الخشبية الجذابة التي تجمع العمق والجاذبية — خشبي يسحر بأناقة هادئة.",
      "woody-elegant":    "تميل/ين للعطور الخشبية الأنيقة — فخامة هادئة تناسب كل مناسبة.",
      "woody-luxury":     "تميل/ين للعطور الخشبية الفاخرة التي تجمع الأصالة والثراء — نبيل كلاسيكي لا يتقادم.",
      // شرقي
      "oriental-confident": "تميل/ين للعطور الشرقية العميقة التي تفرض حضورها بقوة — شرقي واثق يترك أثراً لا يُمحى.",
      "oriental-attractive":"تميل/ين للعطور الشرقية الجذابة التي تمزج الغموض والفخامة — حضور آسر يسحر من حولك.",
      "oriental-elegant":  "تميل/ين للعطور الشرقية الغامضة الأنيقة — عمق هادئ يعكس شخصيتك المتميزة.",
      "oriental-luxury":   "تميل/ين للعطور الشرقية الفاخرة الأصيلة — ملكي يليق بأرقى المناسبات.",
      "oriental-longlast": "تميل/ين للعطور الشرقية التي تترك أثراً قوياً يدوم طويلاً — شرقي يُعرف بك.",
      "oriental-mysterious":"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — حضور آسر يجعل الناس يرغبون في معرفتك أكثر.",
      "woody-mysterious":   "تميل/ين للعطور الخشبية العميقة والغامضة — هدوء آسر يثير الفضول.",
      "sweet-mysterious":   "تميل/ين للعطور الحلوة الداكنة التي تجمع الدفء والغموض — جاذبية هادئة تثير الفضول.",
      "oriental-firstlook":"تريد/ين عطراً شرقياً يصنع انطباعاً أولاً لا يُنسى — آسر يسحر من أول لقاء.",
      // حلو
      "sweet-confident":   "تميل/ين للعطور الحلوة الواثقة التي تجمع الدفء والحضور — حلو راقٍ يعكس شخصيتك الواثقة.",
      "sweet-attractive":  "تميل/ين للعطور الحلوة الجذابة التي تمنح جاذبية طبيعية دافئة — ساحر يقرب القلوب.",
      "sweet-elegant":     "تميل/ين للعطور الحلوة الراقية التي تجمع النعومة والأناقة — دافئ راقٍ لا يمر مرور الكرام.",
      "sweet-luxury":      "تميل/ين للعطور الحلوة الفاخرة التي تجمع الدفء والثراء — شخصية راقية تترك بصمة لا تُنسى.",
      "sweet-longlast":    "تميل/ين للعطور الحلوة الراقية التي تترك انطباعاً أنيقاً يدوم — دفء يبقى في الذاكرة.",
      "sweet-firstlook":   "تريد/ين عطراً حلواً يصنع انطباعاً أولاً جذاباً — دافئ يسحر من أول لقاء.",
    };

    // ابحث على وصف مخصص، fallback للوصف العام
    const dynamicDesc = CHAR_IMP_DESC[`${naChar}-${impKey}`]
      || CHAR_IMP_DESC[`${char}-${impKey}`]
      || null;

    // توليد التاغات ديناميكياً من اختيارات الزبون
    const CHAR_TAG_AR = {
  fresh:"منعش", clean:"نظيف", musky:"مسكي", floral:"زهري",
  woody:"خشبي", oriental:"شرقي", sweet:"حلو", heavy:"عميق",
  aquatic:"أكواتيك", fruity:"فاكهي",
};
    const OCC_TAG_AR = {
      daily:"يومي", evening:"سهرات", dates:"رومانسي",
      travel:"سفر", allday:"متعدد",
    };
    const IMP_TAG_AR = {
      luxury:"فاخر", confident:"واثق", attractive:"جذاب",
      elegant:"أنيق", fresh_imp:"خفيف", mysterious:"غامض", longlast:"مؤثر", firstlook:"ملفت",
    };
    const CHAR_TAG_FR = {
      fresh:"Frais", clean:"Propre", floral:"Floral", woody:"Boisé",
      oriental:"Oriental", sweet:"Doux", heavy:"Profond", musky:"Musqué",
    };
    const OCC_TAG_FR = {
      daily:"Quotidien", evening:"Soirée", dates:"Romantique",
      travel:"Voyage", allday:"Polyvalent",
    };
    const IMP_TAG_FR = {
      luxury:"Luxueux", confident:"Assuré", attractive:"Séduisant",
      elegant:"Élégant", fresh_imp:"Léger", mysterious:"Mystérieux", longlast:"Marquant", firstlook:"Mémorable",
    };

    // تاغات إضافية للاستعمال كـ fallback إلا كان تكرار
    const CONTEXT_TAG_AR = {
      travel:"عملي", daily:"يومي", evening:"ليلي", dates:"رومانسي", allday:"متعدد",
    };
    const IMP_ALT_TAG_AR = {
      fresh_imp:"خفيف", confident:"قوي", attractive:"جذاب",
      elegant:"هادئ", luxury:"فاخر", longlast:"ثابت", firstlook:"ملفت", mysterious:"آسر",
    };

    const tag1 = CHAR_TAG_AR[na.character] || CHAR_TAG_AR[char] || "مميز";
    const tag2 = OCC_TAG_AR[na.occasion]   || "يومي";
    const tag3Raw = IMP_TAG_AR[na.impression] || "راقي";
    // إلا tag3 = tag1 → استبدل بـ context أو alt
    const tag3 = (tag3Raw === tag1)
      ? (IMP_ALT_TAG_AR[na.impression] || CONTEXT_TAG_AR[na.occasion] || "متميز")
      : tag3Raw;

    const tag1Fr = CHAR_TAG_FR[na.character] || CHAR_TAG_FR[char] || "Distinctif";
    const tag2Fr = OCC_TAG_FR[na.occasion]   || "Quotidien";
    const tag3FrRaw = IMP_TAG_FR[na.impression] || "Raffiné";
    const tag3Fr = (tag3FrRaw === tag1Fr) ? "Léger" : tag3FrRaw;

    const dynamicTags = {
      ar: [tag1, tag2, tag3],
      fr: [tag1Fr, tag2Fr, tag3Fr],
    };

    // جدول الشخصيات — 12 شخصية بأسماء + وصف خاص
    const PERSONA_LOOKUP = {
      // «غموض يخلّي الفضول»
      "oriental-daily-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "oriental-travel-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "oriental-evening-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "oriental-dates-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "woody-daily-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "woody-travel-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "woody-evening-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "woody-dates-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "heavy-daily-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "heavy-travel-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "heavy-evening-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "heavy-dates-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "sweet-daily-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "sweet-travel-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "sweet-evening-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "sweet-dates-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "musky-daily-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "musky-travel-mysterious": { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "musky-evening-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "musky-dates-mysterious": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "oriental-evening-luxury":    { ar:"الملكي الفخم",     fr:"Le Royal Somptueux",          icon:"👑", desc:"تميل/ين للعطور الشرقية الفاخرة التي تفرض حضورها بقوة وأصالة — عطر يليق بالمناسبات الراقية ويترك أثراً ملكياً لا يُنسى." },
      "heavy-evening-luxury":       { ar:"الملكي الفخم",     fr:"Le Royal Somptueux",          icon:"👑", desc:"تميل/ين للعطور الفاخرة العميقة التي تجمع الثقل والأناقة — حضور ملكي يناسب أرقى المناسبات." },
      "sweet-evening-luxury":       { ar:"الملكي الفخم",     fr:"Le Royal Somptueux",          icon:"👑", desc:"تميل/ين للعطور الحلوة الفاخرة التي تجمع الدفء والثراء — شخصية راقية تترك بصمة لا تُنسى." },
      "sweet-dates-luxury":         { ar:"الملكي الفخم",     fr:"Le Royal Somptueux",          icon:"👑", desc:"تميل/ين للعطور الحلوة الفاخرة الرومانسية — دفء ملكي يجعل كل لحظة خاصة لا تُنسى." },
      "sweet-daily-luxury":         { ar:"الفاخر العصري",      fr:"Le Luxueux Moderne",          icon:"💎", desc:"تميل/ين للعطور الحلوة الفاخرة العصرية — دفء راقٍ يناسب الاستعمال اليومي ويترك حضوراً مميزاً." },
      "oriental-evening-attractive":{ ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الشرقية الجذابة التي تمزج بين الغموض والفخامة — حضور آسر يسحر من حولك." },
      "oriental-evening-firstlook": { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تريد/ين أن يتذكرك الجميع من أول لقاء — عطر شرقي فاخر يصنع انطباعاً لا يُمحى." },
      "sweet-daily-longlast":       { ar:"الراقي الملفت",    fr:"Le Raffiné Marquant",         icon:"⭐", desc:"تميل/ين للعطور الحلوة الراقية التي تجمع النعومة والجاذبية — تترك انطباعاً أنيقاً يدوم في ذاكرة من حولك." },
      "sweet-evening-longlast":     { ar:"الراقي الملفت",    fr:"Le Raffiné Marquant",         icon:"⭐", desc:"تميل/ين للعطور الحلوة الراقية للسهرات — دفء أنيق يترك أثراً يصعب نسيانه." },
      "sweet-daily-attractive":     { ar:"الحلو الساحر",    fr:"Le Doux Ensorcelant",         icon:"🍯", desc:"تميل/ين للعطور الحلوة الدافئة التي تمنح جاذبية طبيعية — ساحر يقرب القلوب بأناقة هادئة." },
      "sweet-evening-attractive":   { ar:"الحلو الساحر",    fr:"Le Doux Ensorcelant",         icon:"🍯", desc:"تميل/ين للعطور الحلوة الجذابة للسهرات — دفء يلف الحواس ويترك أثراً رومانسياً." },
      "clean-daily-elegant":        { ar:"الأنيق الراقي",    fr:"L'Élégant Raffiné",           icon:"✨", desc:"تميل/ين للعطور النظيفة الراقية التي تعكس الأناقة الهادئة — عطر يُعبّر عن رقيك دون مبالغة." },
      "clean-evening-elegant":      { ar:"الأنيق الراقي",    fr:"L'Élégant Raffiné",           icon:"✨", desc:"تميل/ين للعطور المسكية الراقية للسهرات — نقاء وأناقة في آن واحد." },
      "clean-daily-fresh_imp":      { ar:"الناعم المخملي",   fr:"Le Doux Velouté",             icon:"🤍", desc:"تميل/ين للعطور المسكية الناعمة التي تمنح إحساساً بالنقاء — خفيف كالحرير يلازمك طوال اليوم." },
      "clean-daily-longlast":       { ar:"الناعم المخملي",   fr:"Le Doux Velouté",             icon:"🤍", desc:"تميل/ين للعطور المسكية الناعمة التي تترك أثراً هادئاً ومميزاً — نقاء يبقى معك ساعات." },
      "clean-daily-attractive":     { ar:"الناعم المخملي",   fr:"Le Doux Velouté",             icon:"🤍", desc:"تميل/ين للعطور النظيفة الجذابة — مسك ناعم يمنح جاذبية طبيعية وحضوراً هادئاً." },
      "fresh-daily-fresh_imp":      { ar:"المنعش الحيوي",    fr:"Le Frais Dynamique",          icon:"🌊", desc:"تميل/ين للعطور المنعشة الخفيفة التي تمنح طاقة وحيوية طوال اليوم." },
      "fresh-daily-confident":      { ar:"المنعش الحيوي",    fr:"Le Frais Dynamique",          icon:"🌊", desc:"تميل/ين للعطور المنعشة الواثقة — انتعاش يعكس شخصيتك النشيطة والواثقة." },
      // منعش + أمسيات/رومانسي — نفس الاسم وصف مختلف
      "fresh-evening-fresh_imp":    { ar:"المنعش الحيوي",    fr:"Le Frais Dynamique",          icon:"🌊", desc:"انتعاش راقٍ بلمسة رومانسية — يجعل حضورك مميزاً في اللحظات الخاصة." },
      "fresh-evening-attractive":   { ar:"المنعش الحيوي",    fr:"Le Frais Dynamique",          icon:"🌊", desc:"تميل/ين للعطور المنعشة الجذابة التي تضيف جاذبية طبيعية في الأمسيات الخاصة." },
      "fresh-evening-elegant":      { ar:"المنعش الحيوي",    fr:"Le Frais Dynamique",          icon:"🌊", desc:"تفضل/ين العطور المنعشة الأنيقة التي تجمع بين الخفة والجاذبية في الأمسيات المميزة." },
      "fresh-evening-confident":    { ar:"المنعش الحيوي",    fr:"Le Frais Dynamique",          icon:"🌊", desc:"انتعاش واثق للأمسيات — منعش بحضور واضح يترك انطباعاً قوياً في كل لقاء." },
      "fresh-dates-attractive":     { ar:"المنعش الحيوي",    fr:"Le Frais Dynamique",          icon:"🌊", desc:"تميل/ين للعطور المنعشة الرومانسية التي تمنح جاذبية طبيعية في المواعيد الخاصة." },
      "fresh-dates-elegant":        { ar:"المنعش الحيوي",    fr:"Le Frais Dynamique",          icon:"🌊", desc:"انتعاش أنيق ورومانسي — يجعل حضورك خفيفاً وجذاباً في اللحظات الحميمة." },
      "fresh-daily-attractive":     { ar:"المنعش الراقي",    fr:"Le Frais Élégant",            icon:"✨", desc:"تميل/ين للعطور المنعشة الراقية التي تمنح كاريزما طبيعية — منعش يلفت الأنظار بأناقة." },
      "fresh-daily-elegant":        { ar:"المنعش الراقي",    fr:"Le Frais Élégant",            icon:"✨", desc:"تميل/ين للعطور المنعشة الأنيقة — انتعاش راقٍ يعكس ذوقك المتميز." },
      "woody-daily-confident":      { ar:"النبيل الكلاسيكي", fr:"Le Noble Classique",          icon:"🎩", desc:"تميل/ين للعطور الخشبية الكلاسيكية التي تعكس الثقة والوقار — شخصية نبيلة تترك انطباعاً احترافياً." },
      "woody-evening-confident":    { ar:"النبيل الكلاسيكي", fr:"Le Noble Classique",          icon:"🎩", desc:"تميل/ين للعطور الخشبية الفاخرة — حضور نبيل يناسب المناسبات والسهرات الراقية." },
      "woody-daily-luxury":         { ar:"الفاخر الكلاسيكي",  fr:"Le Luxueux Classique",        icon:"🎩", desc:"تميل/ين للعطور الخشبية الفاخرة — أناقة كلاسيكية راقية تعكس الثراء والتميز في كل يوم." },
      // خشبي + سهرات + جاذبية → الساحر الفاخر
      "woody-evening-attractive":   { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور الخشبية الجذابة التي تجمع العمق والجاذبية — خشبي آسر يسحر من حولك في السهرات." },
      "woody-evening-firstlook":    { ar:"الساحر الفاخر",     fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تريد/ين عطراً خشبياً يصنع انطباعاً أولاً لا يُنسى — عميق وجذاب يسحر من أول لقاء." },
      // خشبي + سهرات + أناقة → الغامض الساحر
      "woody-evening-elegant":      { ar:"الغامض الساحر",     fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الخشبية الغامضة للسهرات — عمق هادئ وأنيق يثير الفضول ويترك أثراً." },
      "woody-evening-luxury":       { ar:"الملكي الفخم",    fr:"Le Royal Somptueux",          icon:"👑", desc:"تميل/ين للعطور الخشبية الملكية الفاخرة للسهرات — نبيل وثري يليق بأرقى المناسبات." },
      "oriental-evening-elegant":   { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة التي تثير الفضول — عطر ليلي آسر يترك أثراً غامضاً يصعب نسيانه." },
      "oriental-daily-elegant":     { ar:"الغامض الساحر",    fr:"Le Mystérieux Envoûtant",     icon:"🌙", desc:"تميل/ين للعطور الشرقية الغامضة — حضور هادئ وعميق يشعرك بالتميز في كل لحظة." },
      "oriental-daily-luxury":      { ar:"الفاخر العصري",    fr:"Le Luxueux Moderne",          icon:"💎", desc:"تميل/ين للعطور الشرقية الفاخرة العصرية — شرقي راقٍ يجمع الأصالة والحداثة، رفيق مثالي في السفر والاستعمال اليومي." },
      "oriental-travel-confident":   { ar:"الأنيق الواثق",  fr:"L'Élégant Confiant",          icon:"✨", desc:"شرقي راقٍ يجمع بين الأصالة والعملية — يمنحك حضوراً واثقاً أينما كانت وجهتك." },
      "oriental-travel-elegant":     { ar:"الأنيق الواثق",  fr:"L'Élégant Confiant",          icon:"✨", desc:"تميل/ين للعطور الشرقية المتوازنة التي تجمع الأناقة والحضور الواثق — عطر يرافقك بثقة في السفر والمناسبات." },
      "oriental-travel-attractive":  { ar:"الأنيق الواثق",  fr:"L'Élégant Confiant",          icon:"✨", desc:"شرقي أنيق وعملي — يمنحك جاذبية طبيعية وحضوراً واثقاً في كل وجهة جديدة." },
      "oriental-travel-luxury":      { ar:"الفاخر العصري",   fr:"Le Luxueux Moderne",           icon:"💎", desc:"شرقي فاخر ومتوازن — راقٍ بما يكفي للمناسبات، وعملي بما يكفي للسفر." },
      "heavy-daily-luxury":         { ar:"الفاخر العصري",    fr:"Le Luxueux Moderne",          icon:"💎", desc:"تميل/ين للعطور الفاخرة العميقة في اليومي — حضور قوي وراقٍ يعكس شخصيتك المميزة." },
      "heavy-daily-confident":      { ar:"الجريء الواثق",   fr:"L'Audacieux Confiant",        icon:"🔥", desc:"تميل/ين للعطور العميقة الواثقة التي تعكس قوة شخصيتك — حضور جريء لا يمر مرور الكرام." },
      "heavy-evening-confident":    { ar:"الجريء الواثق",   fr:"L'Audacieux Confiant",        icon:"🔥", desc:"تميل/ين للعطور العميقة الجريئة للسهرات — قوة وثقة يتذكرها الجميع." },
      "heavy-daily-attractive":     { ar:"الجريء الواثق",   fr:"L'Audacieux Confiant",        icon:"🔥", desc:"تميل/ين للعطور العميقة الجذابة — جريء يلفت الأنظار بحضور واضح وقوي." },
      "heavy-evening-attractive":   { ar:"الساحر الفاخر",    fr:"L'Envoûtant Luxueux",         icon:"🖤", desc:"تميل/ين للعطور العميقة الجذابة للسهرات — فاخر وآسر يسحر من حولك." },
      "woody-daily-elegant":        { ar:"الفاخر العصري",    fr:"Le Luxueux Moderne",          icon:"💎", desc:"تميل/ين للعطور الخشبية الأنيقة — فخامة عصرية هادئة تناسب كل يوم." },
      "floral-daily-elegant":       { ar:"الزهري الساحر",   fr:"Le Floral Envoûtant",        icon:"🌹", desc:"تميل/ين للعطور الزهرية الراقية الأنيقة — عطر يعكس ذوقاً رفيعاً وأناقة طبيعية." },

      "floral-daily-attractive":    { ar:"الرومانسي الجذاب",fr:"Le Romantique Séduisant",     icon:"🌹", desc:"تميل/ين للعطور الزهرية الجذابة — رومانسي خفيف يمنح جاذبية طبيعية في كل يوم." },


      // 🧭 المستكشف الأنيق — سفر + منعش/نظيف/خشبي خفيف
      "fresh-travel-fresh_imp":     { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"روح محبة للاكتشاف وذوق أنيق — عطر منعش يرافقك أينما أخذتك المغامرة." },
      "fresh-travel-confident":     { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"خفيف، عملي وأنيق — عطر واثق يناسب أسلوب حياة متحرك ومليء بالتجارب." },
      "fresh-travel-elegant":       { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"تميل/ين للعطور المنعشة الأنيقة المخصصة للحركة والسفر — انتعاش راقٍ يرافقك في كل وجهة." },
      "fresh-travel-attractive":    { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"عطر جذاب يعكس روح المستكشف — منعش وأنيق يلفت الأنظار في كل وجهة جديدة." },
      "clean-travel-fresh_imp":     { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"نقاء مسكي خفيف يرافقك في كل رحلة — رفيق مثالي للمستكشف الأنيق." },
      "clean-travel-elegant":       { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"خفيف وعملي وأنيق — نقاء راقٍ يناسب كل مناخ ووجهة في رحلاتك." },
      "clean-travel-attractive":    { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"روح المستكشف وذوق الأنيق — مسك ناعم وجاذبية طبيعية تلازمك في كل رحلة." },
      "woody-travel-elegant":       { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"عمق خشبي خفيف يعكس روح المغامر الأنيق — يرافقك من المدينة إلى أبعد الوجهات." },
      "woody-travel-confident":     { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"نبيل ومغامر في آن واحد — عطر خشبي واثق يعكس شخصيتك الاستكشافية أينما ذهبت." },
      "fresh-travel-luxury":        { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"فخامة خفيفة للمسافر الراقي — منعش وأنيق يليق بكل وجهة حول العالم." },
      "clean-travel-luxury":        { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant",       icon:"🧭", desc:"نقاء فاخر يلازمك في كل رحلة — خفيف وراقٍ يليق بأسلوب حياة المستكشف المتميز." },

      // 🌊 أكواتيك
"aquatic-daily-fresh_imp":  { ar:"الروح البحرية", fr:"L'Âme Marine", icon:"🌊", desc:"تميل/ين للعطور البحرية المنعشة — كنسيم البحر يرافقك طوال اليوم.", desc_fr:"Votre goût penche vers les fragrances marines et fraîches — comme une brise océane qui vous accompagne toute la journée." },
"aquatic-daily-confident":  { ar:"الروح البحرية", fr:"L'Âme Marine", icon:"🌊", desc:"تميل/ين للعطور الأكواتيك الواثقة — حضور منعش وقوي.", desc_fr:"Les fragrances aquatiques assurées vous correspondent — fraîcheur vive et présence affirmée." },
"aquatic-daily-elegant":    { ar:"الروح البحرية", fr:"L'Âme Marine", icon:"🌊", desc:"تميل/ين للعطور البحرية الأنيقة — انتعاش راقٍ وهادئ.", desc_fr:"Les aquatiques élégants vous attirent — fraîcheur raffinée et sobre qui reflète votre goût distinctif." },
"aquatic-daily-attractive": { ar:"الروح البحرية", fr:"L'Âme Marine", icon:"🌊", desc:"تميل/ين للعطور البحرية الجذابة — منعش وخفيف يمنح جاذبية طبيعية.", desc_fr:"Les aquatiques séduisants vous correspondent — frais et léger, il dégage un charme naturel irrésistible." },
"aquatic-evening-elegant":  { ar:"الروح البحرية", fr:"L'Âme Marine", icon:"🌊", desc:"أكواتيك راقٍ للسهرات — اختيار مختلف وجريء.", desc_fr:"Un aquatique raffiné pour les soirées — un choix audacieux et distinctif." },
"aquatic-travel-fresh_imp": { ar:"المستكشف الأنيق", fr:"L'Explorateur Élégant", icon:"🧭", desc:"نسيم بحري يرافقك في كل رحلة.", desc_fr:"Une brise marine qui vous accompagne dans chaque voyage." },

// 🤍 مسكي
"musky-daily-elegant":      { ar:"الناعم المخملي", fr:"Le Doux Velouté", icon:"🤍", desc:"تميل/ين للعطور المسكية الناعمة الراقية — حرير خفي يلازم بشرتك.", desc_fr:"Les muscs doux et veloutés vous correspondent — soyeux et discret, il laisse un sillage raffiné inoubliable." },
"musky-daily-attractive":   { ar:"الناعم المخملي", fr:"Le Doux Velouté", icon:"🤍", desc:"تميل/ين للعطور المسكية الجذابة — ناعم وحريري.", desc_fr:"Les muscs séduisants vous attirent — doux et soyeux, il dégage une séduction naturelle et discrète." },
"musky-daily-fresh_imp":    { ar:"الناعم المخملي", fr:"Le Doux Velouté", icon:"🤍", desc:"تميل/ين للعطور المسكية النظيفة — إحساس بالنقاء والنعومة.", desc_fr:"Les muscs propres vous correspondent — une sensation de pureté et de douceur tout au long de la journée." },
"musky-daily-longlast":     { ar:"الناعم المخملي", fr:"Le Doux Velouté", icon:"🤍", desc:"تميل/ين للعطور المسكية الثابتة — ناعم يبقى معك ساعات.", desc_fr:"Les muscs persistants vous attirent — doux et durable, il reste avec vous des heures durant." },
"musky-evening-elegant":    { ar:"الناعم المخملي", fr:"Le Doux Velouté", icon:"🤍", desc:"مسكي راقٍ للسهرات — ناعم وعميق في آن واحد.", desc_fr:"Un musqué raffiné pour les soirées — doux et profond à la fois, pour une élégance inoubliable." },
"musky-evening-attractive": { ar:"الناعم المخملي", fr:"Le Doux Velouté", icon:"🤍", desc:"تميل/ين للعطور المسكية الجذابة للسهرات.", desc_fr:"Les muscs séduisants pour les soirées — soyeux et envoûtant, il attire tous les regards." },

// 🍑 فاكهي
"fruity-daily-attractive":  { ar:"الفاكهي الجذاب", fr:"Le Fruité Séduisant", icon:"🍑", desc:"تميل/ين للعطور الفاكهية الجذابة — حيوية وانتعاش فاكهي.", desc_fr:"Les fruités séduisants vous correspondent — vitalité et fraîcheur fruitée qui dégage un charme naturel et enjoué." },
"fruity-daily-elegant":     { ar:"الفاكهي الجذاب", fr:"Le Fruité Séduisant", icon:"🍑", desc:"تميل/ين للعطور الفاكهية الراقية — فاكهي أنيق وخفيف.", desc_fr:"Les fruités élégants vous attirent — fruité raffiné et léger qui reflète votre personnalité moderne." },
"fruity-daily-fresh_imp":   { ar:"الفاكهي الجذاب", fr:"Le Fruité Séduisant", icon:"🍑", desc:"تميل/ين للعطور الفاكهية المنعشة — حيوية وطاقة.", desc_fr:"Les fruités frais vous correspondent — vitalité et énergie fruitée pour une sensation de fraîcheur toute la journée." },
"fruity-evening-attractive":{ ar:"الفاكهي الجذاب", fr:"Le Fruité Séduisant", icon:"🍑", desc:"فاكهي جذاب للسهرات — حيوي ومختلف.", desc_fr:"Un fruité séduisant pour les soirées — vif et différent, il laisse une impression enjouée et mémorable." },
"fruity-dates-attractive":  { ar:"الفاكهي الجذاب", fr:"Le Fruité Séduisant", icon:"🍑", desc:"فاكهي رومانسي للأمسيات الخاصة.", desc_fr:"Un fruité romantique pour les soirées intimes — doux et léger, il rend chaque moment spécial." },
"fruity-daily-confident":   { ar:"الفاكهي الجذاب", fr:"Le Fruité Séduisant", icon:"🍑", desc:"تميل/ين للعطور الفاكهية الواثقة — حيوية وطاقة.", desc_fr:"Les fruités assurés vous correspondent — vitalité et dynamisme qui reflètent votre personnalité active." },
    };

    // ابحث على أقرب شخصية حسب character + occasion + impression
    const pLookupKey = `${na.character||char}-${na.occasion||"daily"}-${na.impression||"elegant"}`;
    const lookedUp = PERSONA_LOOKUP[pLookupKey];

    // fallback 1: بدون occasion
    const pLookupKeyNoOcc = `${na.character||char}-daily-${na.impression||"elegant"}`;
    // fallback 2: بدون impression
    const pLookupKeyNoImp = `${na.character||char}-${na.occasion||"daily"}-elegant`;
    // fallback 3: character فقط
    const pLookupKeyCharOnly = `${na.character||char}-daily-elegant`;

    // fallback 4: best of character family
    const CHAR_BEST_KEY = {
      fresh:    "fresh-daily-fresh_imp",
      clean:    "clean-daily-elegant",
      floral:   "floral-daily-elegant",
      woody:    "woody-daily-confident",
      oriental: "oriental-daily-elegant",
      sweet:    "sweet-daily-attractive",
      heavy:    "heavy-daily-confident",
    };
    const pLookupKeyCharBest = CHAR_BEST_KEY[na.character||char] || null;

    const lookedUpFallback = lookedUp
      || PERSONA_LOOKUP[pLookupKeyNoOcc]
      || PERSONA_LOOKUP[pLookupKeyNoImp]
      || PERSONA_LOOKUP[pLookupKeyCharOnly]
      || (pLookupKeyCharBest ? PERSONA_LOOKUP[pLookupKeyCharBest] : null);

    const enrichedPers = {
      ar:      lookedUpFallback?.ar   || "الأنيق الراقي",
      fr:      lookedUpFallback?.fr   || "L'Élégant Raffiné",
      icon:    lookedUpFallback?.icon || "✨",
      tags:    dynamicTags,
      desc:    (() => {
        const base = lookedUpFallback?.desc || dynamicDesc || "تميل/ين لعطور تعكس ذوقك الخاص وتترك انطباعاً مميزاً.";
        // إلا المناسبة سفر — نضيف جملة السفر إلا ما كانتش موجودة
        if (na.occasion === "travel") {
          if (!base.includes("سفر") && !base.includes("وجهة") && !base.includes("رحلة")) {
            if (base.includes("تفرض حضورها") || base.includes("العميقة")) {
              return "شرقي راقٍ يجمع بين الأصالة والعملية — يمنحك حضوراً واثقاً أينما كانت وجهتك.";
            }
            // السفر = أسلوب حياة — نضيف جملة تعكس الحركة والتميز
            const naChar2 = na.character || char;
            const baseNoPoint = base.endsWith(".") ? base.slice(0,-1) : base;
            if (["oriental","heavy","woody"].includes(naChar2)) {
              return baseNoPoint + " — عطر يرافقك بثقة في السفر ويترك بصمة راقية أينما ذهبت.";
            } else if (["sweet"].includes(naChar2)) {
              return baseNoPoint + " — يصلح لمختلف الوجهات ويترك حضوراً دافئاً في كل مكان.";
            } else {
              return baseNoPoint + " — شخصية تحب الحركة والتميز، عطر خفيف يناسب كل وجهة.";
            }
          }
        }
        return base;
      })(),
      desc_fr: lookedUpFallback?.desc_fr || "Votre goût reflète une personnalité distinctive et mémorable.",
    };
    return enrichedPers;
}

// The homepage «بصمتك العطرية» section shows a real example: the same engine, the same persona code,
// run on one fixed set of answers. Nothing is recorded (getResults does not track).
const FF_EXAMPLE_ANSWERS = { gender:"unisex", occasion:"evening", season:"winter", character:"oriental", impression:"attractive", world:"any", budget:"any" };
window.FF_SIGNATURE_EXAMPLE = function () {
  if (!getProducts().length) return null;
  const na = { ...FF_EXAMPLE_ANSWERS };
  if (CONFIG.HAS_DECANT === false) na.sizeType = "full";
  if (CONFIG.HAS_FULL   === false) na.sizeType = "decant";
  // same longevity rule as the quiz (only for an explicit "longlast" or travel answer; neither applies here)
  if (!na.longevity) { if (na.impression === "longlast") na.longevity = "strong"; else if (na.occasion === "travel") na.longevity = "medium"; }
  const results = getResults(na);
  const qs = buildQS(na.sizeType, "ar", na.world);
  const label = (id) => { const q = qs.find(x => x.id === id); const o = q && (q.opts || []).find(x => x.v === na[id]); return o ? o.l : null; };
  return {
    answers: ["occasion", "season", "character", "impression"].map(label).filter(Boolean),
    persona: buildPersona(na),
    top3: results.main.slice(0, 3).map(p => ({ id: p.id, name: p.name, brand: p.brand, image: p.image, pct: p._pct })),
  };
};

// ═══════════════════════════════════════════════════════════════
//  WIDGET CONTENT
// ═══════════════════════════════════════════════════════════════
function WidgetContent({ onClose, lang: langProp, initialStep="intro" }) {
  const [step,       setStep]       = useState(initialStep);
  const [qi,         setQi]         = useState(0);
  const [ans,        setAns]        = useState(
    CONFIG.STORE_SELLS === "all" ? {} : { gender: CONFIG.STORE_SELLS });
  const [res,        setRes]        = useState({ main:[], similar:[] });
  const [pers,       setPers]       = useState(null);
  const [aKey,       setAKey]       = useState(0);
  const [loadingIdx, setLoadingIdx] = useState(0);
  const [productsReady, setProductsReady] = useState(!CONFIG.SHEETS_API_URL);
  const lang = langProp || CONFIG.DEFAULT_LANGUAGE || "ar";

  // ── حمل العطور من Sheets ──────────────────────────────────────
  useEffect(() => {
    if (!CONFIG.SHEETS_API_URL || window.__ffDP__) {
      setProductsReady(true);
      return;
    }
    loadProductsFromSheets().then(() => setProductsReady(true));
  }, []);
  useEffect(() => {
  window.track && window.track("widget_open", {});
}, []);
  const t = TRANSLATIONS[lang];
  const questions = buildQS(ans.sizeType, lang, ans.world);
  // the store page's welcome says how many questions there are (first count only; the quiz itself is unchanged)
  useEffect(() => {
    if (typeof window === "undefined" || window.__FF_QCOUNT__) return;
    window.__FF_QCOUNT__ = questions.length;
    window.dispatchEvent(new CustomEvent("ff:qcount", { detail: questions.length }));
  }, [questions.length]);

  function getBudgetOpts(q) {
    const st = ans.sizeType || q?.sizeType || CONFIG.DEFAULT_SIZE || "full";
    const validSt = (st === "decant" || st === "full" || st === "any") ? st : "full";
    return calcDynamicBudget(validSt, lang, ans.world) || [];
  }

  function toggleBudgetSize() {
    const current = ans.sizeType || CONFIG.DEFAULT_SIZE || "full";
    const next = current === "full" ? "decant" : "full";
    setAns(a=>({...a, sizeType: next, budget: null}));
    setAKey(k=>k+1);
  }

  const answer = async (qId, val) => {
    // where customers stop: one «quiz_step» per question and visit (no answer value, no personal data)
    if (!STEPS_SENT.has(qId)) { STEPS_SENT.add(qId); window.track && window.track("quiz_step", { q: qId, step: String(qi + 1) }); }
    let na = {...ans, [qId]:val};
    // a new fragrance world changes the budget ranges, so an earlier budget answer no longer applies
    if (qId === "world" && val !== ans.world) na.budget = null;
    // bottle ↔ decant changes the budget ranges too
    if (qId === "sizeType" && val !== ans.sizeType) na.budget = null;
    // sizeType تلقائي حسب CONFIG
    if (CONFIG.HAS_DECANT === false) na.sizeType = "full";
    if (CONFIG.HAS_FULL   === false) na.sizeType = "decant";
    // isGift من الـ toggle مش من السؤال
    // sizeType من الـ budget toggle
    setAns(na);
    const updatedQS = buildQS(na.sizeType, lang, na.world);
    if (qi+1 < updatedQS.length) {
      setTimeout(()=>{setQi(q=>q+1); setAKey(k=>k+1);}, 200);
      return;
    }
    setStep("loading");
    setLoadingIdx(0);
    // Cycle through loading messages every 700ms
    const msgs = TRANSLATIONS[lang]?.loadingMsgs || [];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % msgs.length;
      setLoadingIdx(idx);
    }, 900);
    await new Promise(r=>setTimeout(r, msgs.length * 900 + 400));
    clearInterval(interval);
    // الثبات — ماشي خاصية ديال الزبون، خاصية ديال العطر
    // نستعملو فقط كـ tiebreaker بين عطور متقاربين
    // ما نفرضوش — نخلي الداتا ديال العطر تتكلم
    // الاستنتاج: فقط إلا كاين context واضح
    if (!na.longevity) {
      const occ  = na.occasion  || "daily";
      const imp  = na.impression|| "";
      // فقط حالتين واضحتين
      if (imp === "longlast") {
        na.longevity = "strong";  // الزبون صراحةً طلب أثر طويل
      } else if (occ === "travel") {
        na.longevity = "medium";  // سفر = توازن (مش light ولا strong)
      }
      // باقي الحالات — ما نفرضوش، الثبات يتحدد من الداتا ديال العطر
    }
    const results = getResults(na);
    results.main.forEach(p => {
  window.track && window.track("result_shown", {
    perfume: p.name,
    pid: p.id,
    character: na.character,
    occasion: na.occasion,
  });
});
    window.track && window.track("quiz_complete", {
  gender: CONFIG.STORE_SELLS === "all" ? na.gender : null,   // non posee = non enregistree
  character: na.character,
  occasion: na.occasion,
  impression: na.impression,
});
    const enrichedPers = buildPersona(na);
    setRes(results); setPers(enrichedPers);
    // UX rules حسب الـ pct
    const topPct = results.main[0]?._pct ?? 100;

   if (!results.main.length || topPct < 70) {
      // سجل Lost Sale
      window.track && window.track("lost_sale", {
        gender:     na.gender,
        character:  na.character,
        occasion:   na.occasion,
        impression: na.impression,
        season:     na.season,
        budget:     na.budget,
      });
      if (CONFIG.PAGE_MODE) {
        const nr = nearResults(na);
        setRes(nr ? { ...nr.res, nearReason: nr.reason } : { main: [], similar: [], nearReason: "none" });
        window.track && window.track("near_results", { reason: nr ? nr.reason : "none", count: nr ? nr.res.main.length : 0 });
      }
      setStep("empty");
    } else {
      setStep("results");
    }
  };

  const [favPicked,       setFavPicked]       = useState(null);
  const [picked,          setPicked]          = useState(null); // option just chosen (visual feedback only)
  const [personaFeedback, setPersonaFeedback] = useState(null); // "yes" | "no"

  const reset = () => {
    setStep(initialStep); setQi(0);
    setAns(CONFIG.STORE_SELLS === "all" ? {} : { gender: CONFIG.STORE_SELLS });
    if (CONFIG.PAGE_MODE) window.scrollTo(0, 0);
    setRes({main:[],similar:[]}); setPers(null);
    setFavPicked(null); setPersonaFeedback(null); setAKey(k=>k+1);
  };

  const pickFavorite = (p) => {
    setFavPicked(p.id);
    // Track favorite pick — full context for analytics
    const position = res.main.findIndex(m=>m.id===p.id) + 1;
window.track && window.track("favorite_pick", {
  gender:      ans.gender,
  character:   ans.character,
  occasion:    ans.occasion,
  impression:  ans.impression,
  perfume:     p.name,
});
  };

  // ── Error State — ما كاين عطور ────────────────────────────
  if (productsReady && getProducts().length === 0) {
    const err = getLoadError();
    const msg = lang === "fr"
      ? err === "invalid_key"    ? "Clé de licence invalide."
      : err === "licence_expired" ? "Licence expirée. Contactez RihaFlow."
      : err === "empty_catalog"   ? "Aucun parfum disponible pour le moment."
      : err === "network_error"   ? "Impossible de charger les parfums. Réessayez plus tard."
      : "Erreur de chargement. Contactez le support."
      : err === "invalid_key"    ? "مفتاح الترخيص غير صحيح."
      : err === "licence_expired" ? "انتهت صلاحية الترخيص. تواصل مع RihaFlow."
      : err === "empty_catalog"   ? "لا توجد عطور متاحة حالياً."
      : err === "network_error"   ? "تعذر تحميل العطور. المرجو المحاولة لاحقاً."
      : "خطأ في التحميل. تواصل مع الدعم.";

    return (
      <div style={{ overflowY:"auto", flex:1, padding:"4px 18px 22px", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ textAlign:"center", color:"#5B2A86", padding:24 }}>
          <div style={{ fontSize:32, marginBottom:12 }}>⚠️</div>
          <div style={{ fontSize:15, lineHeight:1.7, color:"#888" }}>{msg}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={CONFIG.PAGE_MODE ? "ff-flow" : undefined} style={{ overflowY:"auto", flex:1, padding:"4px 18px 22px" }}>

      {/* INTRO */}
      {step==="intro" && (
        <div style={{ animation:"up .4s ease both" }}>
          <div style={{ textAlign:"center", marginBottom:18, paddingTop:4 }}>
            <div style={{ fontSize:23, fontWeight:900, color:"#211F23", marginBottom:8, lineHeight:1.3 }}>
              {t.title}
            </div>
            <div style={{ fontSize:12, color:"rgba(91,42,134,0.7)", lineHeight:1.8 }}>
              {t.subtitle}
              <span style={{ color:"#5B2A86", fontWeight:700 }}> {(window.__FF_CONFIG__?.STORE_NAME || "RihaFlow").toUpperCase()} </span>
              {t.exclusive}
            </div>
          </div>
          <div style={{ display:"flex", marginBottom:20,
            background:"rgba(91,42,134,0.04)",
            border:"1px solid rgba(91,42,134,0.09)",
            borderRadius:11, overflow:"hidden" }}>
            {[["💎",`${getProducts().length} ${lang==="ar"?"عطر في انتظارك":"parfums disponibles"}`],["⚡",t.statsSec],["🆓",lang==="ar"?"مجاني 100%":"100% gratuit"]].map(([ic,lb],i)=>(
              <div key={lb} style={{ flex:1, padding:"11px 6px", textAlign:"center",
                borderRight:i<2?"1px solid rgba(91,42,134,0.09)":"none" }}>
                <div style={{ fontSize:15, marginBottom:2 }}>{ic}</div>
                <div style={{ fontSize:9, color:"rgba(91,42,134,0.7)", fontWeight:700 }}>{lb}</div>
              </div>
            ))}
          </div>
          {/* Toggle: هدية فقط */}
          <div style={{ marginBottom:14 }}>
            <button onClick={()=>setAns(a=>({...a, isGift: a.isGift ? null : "gift"}))}
              style={{
                width:"100%", padding:"9px 0", borderRadius:10, cursor:"pointer",
                fontFamily:"inherit", fontSize:12, fontWeight:800,
                border:`1.5px solid ${ans.isGift ? "#5B2A86" : "rgba(33,31,35,0.1)"}`,
                background: ans.isGift ? "rgba(91,42,134,0.12)" : "rgba(33,31,35,0.03)",
                color: ans.isGift ? "#5B2A86" : "rgba(33,31,35,0.3)",
                transition:"all .2s",
              }}>
              🎁 {lang==="fr" ? "C'est un cadeau ?" : "العطر هدية؟"}
            </button>
          </div>

          <button onClick={()=>setStep("questions")} style={{
            width:"100%", padding:"14px 0",
            background:`linear-gradient(135deg,${"#5B2A86"},${"#3B185B"})`,
            border:"none", borderRadius:12,
            color:"#FFFFFF", fontSize:15, fontWeight:800,
            cursor:"pointer", fontFamily:"inherit" }}>
            {t.start}
          </button>
          <div style={{ textAlign:"center", marginTop:10 }}>
            <span style={{ fontSize:11, color:"rgba(91,42,134,0.55)" }}>
              ✨ {lang==="fr" ? "Sans inscription · 100% gratuit" : "بدون تسجيل · مجاني 100%"}
            </span>
          </div>
        </div>
      )}

      {/* QUESTIONS — site page: same questions, answers and flow, presented as the RihaFlow experience */}
      {step==="questions" && CONFIG.PAGE_MODE && (() => {
        const q = questions[qi];
        const opts = q?.id==="budget" ? (getBudgetOpts(q) || []) : (q?.opts || []);
        const size = ans.sizeType||CONFIG.DEFAULT_SIZE||"full";
        return (
          <div className="ffq" key={`q${aKey}`}>
            <div className="ffq-top">
              <FFPrint className="ffq-print" total={questions.length} done={qi}/>
              <p className="ffq-step">
                {lang==="fr" ? <>Question <b>{qi+1}</b> sur {questions.length}</> : <>السؤال <b>{qi+1}</b> من {questions.length}</>}
              </p>
            </div>
            <h2 className="ffq-title">{q?.q}</h2>
            {q?.sub ? <p className="ffq-sub">{q.sub}</p> : null}
            {q?.id === "budget" && q?.hasToggle && (
              <div className="ffq-seg" role="group" aria-label={lang==="fr" ? "Format" : "الحجم"}>
                {["full","decant"].map(st=>(
                  <button key={st} type="button" aria-pressed={size===st} onClick={()=>{ if (size!==st) toggleBudgetSize(); }}>
                    {st==="full" ? (lang==="fr" ? "Flacon complet" : "زجاجة كاملة") : "Décante"}
                  </button>
                ))}
              </div>
            )}
            <div className={"ffq-opts n" + opts.length + (q?.id === "budget" ? " is-list" : "") + (QUIZ_IMG_Q[q?.id] ? " is-visual vq-" + q.id : "")}>
              {opts.map((o,i)=>{ const img = QUIZ_IMG_Q[q?.id] ? `/images/quiz/${QUIZ_IMG_Q[q.id]}-${o.v}.webp` : null; return (
                <button key={o.v} type="button" aria-pressed={picked===`${aKey}:${o.v}`} className={"ffq-opt" + (img ? " has-img" : "") + (picked===`${aKey}:${o.v}` ? " is-picked" : "")}
                  style={{ animationDelay: `${i*0.04}s` }}
                  onClick={()=>{
                    setPicked(`${aKey}:${o.v}`); answer(q.id, o.v);
                    // bring the next question into view when the visitor had scrolled down to answer
                    setTimeout(()=>{ const top = document.querySelector(".ff-page"); if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: "smooth", block: "start" }); }, 230);
                  }}>
                  {img ? (QUIZ_IMG_PENDING.has(`${q.id}:${o.v}`)
                         ? <span className="ffq-media is-pending" aria-hidden="true"><span>{o.i}</span></span>
                         : <span className="ffq-media" aria-hidden="true"><img src={img} alt="" loading={i < 4 ? "eager" : "lazy"} decoding="async" draggable="false"/></span>)
                       : <span className="ffq-icon" aria-hidden="true">{ICONS[ICON_MAP[o.v]] || <span className="ffq-emoji">{o.i}</span>}</span>}
                  <span className="ffq-text">
                    <span className="ffq-label">{o.l}</span>
                    {(o.d || o.detail) ? <span className="ffq-desc">{o.d}{o.detail ? ` — ${o.detail}` : ""}</span> : null}
                  </span>
                  {img ? <span className="ffq-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span> : null}
                </button>
              ); })}
            </div>
            {q?.id==="sizeType" && <p className="ffq-hint">{t.decantHint}</p>}
          </div>
        );
      })()}

      {/* QUESTIONS */}
      {step==="questions" && !CONFIG.PAGE_MODE && (
        <div key={`q${aKey}`} style={{ animation:"up .28s ease both" }}>
          <div style={{ display:"flex", justifyContent:"space-between",
            alignItems:"center", marginBottom:12, paddingTop:4 }}>
            <span style={{ fontSize:14, fontWeight:900, color:"#211F23" }}>
              {questions[qi]?.q}
            </span>
            <span style={{ fontSize:10, color:"rgba(91,42,134,0.4)" }}>
              {qi+1}/{questions.length}
            </span>
          </div>
          <div style={{ display:"flex", gap:3, marginBottom:6 }}>
            {questions.map((_,i)=>(
              <div key={i} style={{ flex:1, height:2, borderRadius:99,
                background:i<=qi?`linear-gradient(90deg,${"#5B2A86"},${"#8A5BB8"})`:"rgba(33,31,35,0.06)",
                transition:"background .4s" }}/>
            ))}
          </div>
          <div style={{ fontSize:12, color:"rgba(91,42,134,0.6)", marginBottom:16 }}>
            {questions[qi]?.sub}
          </div>
          {/* Toggle Décante/Full في سؤال الميزانية */}
          {questions[qi]?.id === "budget" && questions[qi]?.hasToggle && (
            <div style={{ display:"flex", gap:6, marginBottom:12 }}>
              {["full","decant"].map(st=>(
                <button key={st}
                  onClick={()=>toggleBudgetSize()}
                  style={{
                    flex:1, padding:"8px 0", borderRadius:9, cursor:"pointer",
                    fontFamily:"inherit", fontSize:12, fontWeight:800,
                    border:`1.5px solid ${(ans.sizeType||CONFIG.DEFAULT_SIZE||"full")===st ? "#5B2A86" : "rgba(33,31,35,0.1)"}`,
                    background:(ans.sizeType||CONFIG.DEFAULT_SIZE||"full")===st ? "rgba(91,42,134,0.12)" : "rgba(33,31,35,0.03)",
                    color:(ans.sizeType||CONFIG.DEFAULT_SIZE||"full")===st ? "#5B2A86" : "rgba(33,31,35,0.3)",
                    transition:"all .2s",
                  }}>
                  {st==="full"
                    ? (lang==="fr" ? "🫗 Flacon complet" : "🫗 زجاجة كاملة")
                    : (lang==="fr" ? "🧴 Décante"        : "🧴 Décante")}
                </button>
              ))}
            </div>
          )}

          <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
            {(questions[qi]?.id==="budget"
              ? (getBudgetOpts(questions[qi]) || [])
              : (questions[qi]?.opts || [])
            ).map((o,i)=>(
              <button key={o.v} className="ff-opt"
                onClick={()=>answer(questions[qi].id, o.v)}
                style={{ display:"flex", alignItems:"center", gap:10,
                  background:"rgba(33,31,35,0.022)",
                  border:`1px solid ${"rgba(33,31,35,0.08)"}`,
                  borderRadius:11, padding:"11px 12px",
                  cursor:"pointer", fontFamily:"inherit",
                  textAlign:"right", width:"100%",
                  animation:`up .3s ease ${i*.05}s both`,
                  transition:"all .2s ease" }}>
                <div style={{ width:44, height:44, flexShrink:0,
                  background:"rgba(91,42,134,0.08)",
                  border:"1px solid rgba(91,42,134,0.2)",
                  borderRadius:11, display:"flex", alignItems:"center",
                  justifyContent:"center" }}>
                  {ICONS[ICON_MAP[o.v]] || <span style={{fontSize:22}}>{o.i}</span>}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:15, fontWeight:800, color:"#211F23" }}>{o.l}</div>
                  <div style={{ fontSize:12, color:"rgba(91,42,134,0.65)", marginTop:2 }}>
                    {o.d}{o.detail ? ` — ${o.detail}` : ""}
                  </div>
                </div>
                <div style={{ color:"rgba(91,42,134,0.2)", fontSize:13 }}>←</div>
              </button>
            ))}
          </div>
          {questions[qi]?.id==="sizeType" && (
            <div style={{ marginTop:10, padding:"9px 13px",
              background:"rgba(91,42,134,0.04)",
              border:"1px solid rgba(91,42,134,0.1)", borderRadius:10 }}>
              <div style={{ fontSize:10, color:"rgba(91,42,134,0.6)", lineHeight:1.7 }}>
                {t.decantHint}
              </div>
            </div>
          )}
        </div>
      )}

      {/* LOADING — site page */}
      {step==="loading" && CONFIG.PAGE_MODE && (
        <div className="ffl" role="status" aria-live="polite">
          <FFPrint className="ffl-print"/>
          <p className="ffl-msg" key={loadingIdx}>{(t.loadingMsgs || [])[loadingIdx] || t.loading}</p>
          <p className="ffl-sub">{window.__FF_STORE__
            ? (lang==="fr" ? `Nous choisissons parmi les parfums de ${window.__FF_STORE__.name}…` : `نختار لك من عطور ${window.__FF_STORE__.name}…`)
            : (lang==="fr" ? `Analyse de ${getProducts().length} parfums` : `نقارن اختياراتك مع ${getProducts().length} عطر`)}</p>
        </div>
      )}

      {/* LOADING */}
      {step==="loading" && !CONFIG.PAGE_MODE && (
        <div style={{ textAlign:"center", paddingTop:50,
          display:"flex", flexDirection:"column", alignItems:"center", gap:18 }}>

          {/* Spinner مزدوج */}
          <div style={{ position:"relative", width:60, height:60 }}>
            <div style={{ position:"absolute", inset:0,
              border:"2px solid rgba(91,42,134,0.08)",
              borderTopColor:"#5B2A86", borderRadius:"50%",
              animation:"spin .9s linear infinite" }}/>
            <div style={{ position:"absolute", inset:8,
              border:"2px solid rgba(91,42,134,0.05)",
              borderBottomColor:"rgba(91,42,134,0.4)", borderRadius:"50%",
              animation:"spin 1.4s linear infinite reverse" }}/>
            <div style={{ position:"absolute", inset:0,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:18 }}>✦</div>
          </div>

          {/* رسائل متغيرة */}
          <div style={{ minHeight:44, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
            <div style={{
              fontSize:13, fontWeight:700, color:"#211F23",
              animation:"fade .4s ease",
            }}>
              <span key={loadingIdx} style={{animation:"fade .4s ease"}}>
              {(t.loadingMsgs || [])[loadingIdx] || t.loading}
              </span>
            </div>
            {/* Progress dots */}
            <div style={{ display:"flex", gap:5, marginTop:4 }}>
              {[0,1,2,3].map(i=>(
                <div key={i} style={{
                  width:5, height:5, borderRadius:"50%",
                  background: i <= loadingIdx ? "#5B2A86" : "rgba(91,42,134,0.15)",
                  transition:"background .3s ease",
                }}/>
              ))}
            </div>
          </div>

          <div style={{ fontSize:10, color:"rgba(91,42,134,0.35)", marginTop:4 }}>
            {lang==="fr" ? `Analyse de ${getProducts().length} parfums` : `نحلّل ${getProducts().length} عطر`}
          </div>
        </div>
      )}

      {/* RESULTS */}
      {step==="results" && CONFIG.PAGE_MODE && (
        <ResultsPage res={res} pers={pers} ans={ans} lang={lang} t={t} questions={questions} reset={reset}
          favPicked={favPicked} pickFavorite={pickFavorite}
          personaFeedback={personaFeedback} setPersonaFeedback={setPersonaFeedback}/>
      )}
      {step==="empty" && CONFIG.PAGE_MODE && (
        <ResultsPage res={res || { main: [], similar: [] }} pers={pers} ans={ans} lang={lang} t={t} questions={questions} reset={reset}
          favPicked={favPicked} pickFavorite={pickFavorite}
          personaFeedback={personaFeedback} setPersonaFeedback={setPersonaFeedback} near={res?.nearReason || "none"}/>
      )}
      {step==="results" && !CONFIG.PAGE_MODE && (
        <div style={{ animation:"up .4s ease" }}>

          {/* UX Warning — حسب الـ pct */}
          {(()=>{
            const topPct = res.main[0]?._pct ?? 100;
            if (res.main.length === 1 && topPct < 80) {
              return (
                <div style={{
                  background:"rgba(91,42,134,0.06)",
                  border:"1px solid rgba(91,42,134,0.2)",
                  borderRadius:11, padding:"11px 14px", marginBottom:14,
                  display:"flex", alignItems:"flex-start", gap:10,
                }}>
                  <span style={{ fontSize:16, flexShrink:0 }}>⚠️</span>
                  <div>
                    <div style={{ fontSize:11, fontWeight:800, color:"#5B2A86", marginBottom:3 }}>
                      {lang==="fr" ? "Votre goût est très précis" : "ذوقك دقيق جداً"}
                    </div>
                    <div style={{ fontSize:10, color:"rgba(91,42,134,0.7)", lineHeight:1.6 }}>
                      {lang==="fr"
                        ? "Un seul parfum correspond à vos critères. Contactez-nous pour plus d'options."
                        : "وجدنا عطراً واحداً فقط قريباً من اختياراتك. تواصل مع المتجر لنساعدك."}
                    </div>
                  </div>
                </div>
              );
            }
            if (topPct >= 80 && topPct < 90) {
              return (
                <div style={{
                  background:"rgba(91,42,134,0.04)",
                  border:"1px solid rgba(91,42,134,0.12)",
                  borderRadius:11, padding:"9px 14px", marginBottom:14,
                  display:"flex", alignItems:"center", gap:8,
                }}>
                  <span style={{ fontSize:13 }}>💡</span>
                  <div style={{ fontSize:10, color:"rgba(91,42,134,0.7)" }}>
                    {lang==="fr"
                      ? "Résultats limités — essayez d'ajuster certains critères pour plus d'options."
                      : "النتائج محدودة — جرّب تعديل بعض الشروط لتظهر اقتراحات أكثر."}
                  </div>
                </div>
              );
            }
            return null;
          })()}

          {/* Persona */}
          <div style={{ textAlign:"center", marginBottom:14, paddingTop:4 }}>
            <div style={{ fontSize:22, fontWeight:900, color:"#211F23", marginBottom:6, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
              <span style={{color:"#5B2A86", fontSize:18}}>✦</span>
              {t.results}
              <span style={{color:"#5B2A86", fontSize:18}}>✦</span>
            </div>
            <div style={{ fontSize:11, color:"rgba(91,42,134,0.6)", marginBottom:10, display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
              <span>•</span>
            <span>{t.fromStore} {(window.__FF_CONFIG__?.STORE_NAME || "RihaFlow").toUpperCase()}</span>              <span>•</span>
            </div>
            {ans.isGift === "gift" ? (
              <div style={{ background:"rgba(251,191,36,0.06)",
                border:"1px solid rgba(251,191,36,0.2)",
                borderRadius:12, padding:"12px 16px",
                display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ fontSize:22, flexShrink:0 }}>🎁</div>
                <div>
                  <div style={{ fontSize:15, fontWeight:900, color:"rgba(251,191,36,0.95)", marginBottom:4 }}>
                    {t.giftPersona}
                  </div>
                  <div style={{ fontSize:11, fontWeight:500, color:"rgba(33,31,35,0.72)", lineHeight:1.8 }}>
                    {t.giftPersonaSub}
                  </div>
                </div>
              </div>
            ) : pers && (
              <div style={{ background:"rgba(91,42,134,0.045)",
                border:"1px solid rgba(91,42,134,0.2)",
                borderRadius:13, padding:"14px 16px" }}>
                {/* Header: label + icon */}
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                  <div style={{ fontSize:10, color:"rgba(91,42,134,0.6)", fontWeight:700 }}>
                    {t.personaLabel}
                  </div>
                  <div style={{ fontSize:22 }}>{pers.icon}</div>
                </div>
                {/* Persona name — حسب الجنس */}
                <div style={{ fontSize:18, fontWeight:900, color:"#5B2A86", marginBottom:8 }}>
                  {lang==="fr" ? pers.fr :
                    ans.gender==="men"   && pers.ar_male   ? pers.ar_male   :
                    ans.gender==="women" && pers.ar_female ? pers.ar_female :
                    pers.ar}
                </div>
                {/* Tags */}
                <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:10 }}>
                  {(lang==="fr" ? pers.tags.fr : pers.tags.ar).map(tag=>(
                    <span key={tag} style={{
                      fontSize:10, fontWeight:700,
                      color:"#FFFFFF",
                      background:`linear-gradient(135deg,${"#5B2A86"},${"#3B185B"})`,
                      padding:"3px 10px", borderRadius:99,
                    }}>{tag}</span>
                  ))}
                </div>
                {/* Desc */}
                <div style={{ fontSize:11, fontWeight:500, color:"rgba(33,31,35,0.72)", lineHeight:1.8, marginBottom:12 }}>
                  {lang==="fr" ? (pers.desc_fr || pers.desc) :
                    ans.gender==="men"   && pers.desc_male   ? pers.desc_male   :
                    ans.gender==="women" && pers.desc_female ? pers.desc_female :
                    pers.desc}
                </div>
                {/* 👍 هل تشبهك هذه الشخصية؟ */}
                <div style={{ borderTop:"1px solid rgba(91,42,134,0.12)", paddingTop:10,
                  display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  {personaFeedback === null ? (
                    <>
                      <div style={{ fontSize:10, color:"rgba(91,42,134,0.55)" }}>
                        {lang==="fr" ? "Cette signature vous ressemble ?" : "هل تشبهك هذه البصمة؟"}
                      </div>
                      <div style={{ display:"flex", gap:6 }}>
                       <button onClick={()=>{
  setPersonaFeedback("yes");
  window.track && window.track("persona_feedback",{ character:ans.character, impression:ans.impression, perfume:"yes" });
}} style={{ padding:"4px 13px", borderRadius:7, border:"1px solid rgba(92,184,138,0.35)", background:"rgba(92,184,138,0.08)", color:"#2E8B5E", fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>
  👍
</button>
<button onClick={()=>{
  setPersonaFeedback("no");
  window.track && window.track("persona_feedback",{ character:ans.character, impression:ans.impression, perfume:"no" });
}} style={{ padding:"4px 13px", borderRadius:7, border:"1px solid rgba(224,85,85,0.3)", background:"rgba(224,85,85,0.08)", color:"#E05555", fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>
  👎
</button>
                      </div>
                    </>
                  ) : (
                    <div style={{ fontSize:10, color:"rgba(91,42,134,0.55)", width:"100%", textAlign:"center" }}>
                      {lang==="fr" ? "Merci pour votre retour 🙏" : "شكراً على رأيك 🙏"}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Main 3 cards */}
          <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:18 }}>
            {res.main.map((p,i)=>(
              <PCard key={p.id} p={p} ans={ans} lang={lang}/>
            ))}
          </div>

          {/* Similar Section */}
          {res.similar.length > 0 && (
            <div style={{ marginBottom:16 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                <div style={{ flex:1, height:1, background:"rgba(33,31,35,0.06)" }}/>
                <span style={{ fontSize:11, color:"rgba(91,42,134,0.75)", fontWeight:700, whiteSpace:"nowrap" }}>
                  {t.similar}
                </span>
                <div style={{ flex:1, height:1, background:"rgba(33,31,35,0.06)" }}/>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                {res.similar.map(p=>(
                  <PCard key={p.id} p={p} ans={ans} isSmall={true} lang={lang}/>
                ))}
              </div>
            </div>
          )}

          {/* ⭐ أي عطر أعجبك أكثر؟ */}
          {res.main.length > 0 && (
            <div style={{
              background:"rgba(91,42,134,0.04)",
              border:"1px solid rgba(91,42,134,0.12)",
              borderRadius:13, padding:"14px 14px 12px",
              marginBottom:14,
            }}>
              {!favPicked ? (
                <>
                  <div style={{ fontSize:12, fontWeight:800, color:"#5B2A86", marginBottom:10, textAlign:"center" }}>
                    ⭐ {t.favoriteQ}
                  </div>
                  <div style={{ display:"flex", gap:7 }}>
                    {res.main.map((p,i)=>(
                      <button key={p.id} onClick={()=>pickFavorite(p)}
                        style={{
                          flex:1, padding:"8px 4px",
                          background:"rgba(91,42,134,0.06)",
                          border:"1px solid rgba(91,42,134,0.18)",
                          borderRadius:9, cursor:"pointer",
                          fontFamily:"inherit", transition:"all .2s",
                        }}
                        onMouseEnter={e=>{e.currentTarget.style.background="rgba(91,42,134,0.15)";}}
                        onMouseLeave={e=>{e.currentTarget.style.background="rgba(91,42,134,0.06)";}}>
                        <div style={{ fontSize:14, marginBottom:3 }}>
                          {i===0?"🥇":i===1?"🥈":"🥉"}
                        </div>
                        <div style={{ fontSize:9, color:"#5B2A86", fontWeight:700, lineHeight:1.3 }}>
                          {(()=>{
                            // خد أول كلمة مهمة من الاسم
                            const words = p.name.split(/[\s\-–]+/);
                            const skip = ["decantage","pour","homme","femme","de","la","le","les","eau","parfum"];
                            const meaningful = words.filter(w=>w.length>2 && !skip.includes(w.toLowerCase()));
                            const short = meaningful.slice(0,2).join(" ");
                            return short.length > 2 ? short : p.name.slice(0,14);
                          })()}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize:9, color:"rgba(91,42,134,0.35)", textAlign:"center", marginTop:7 }}>
                    {t.favoriteHint}
                  </div>
                </>
              ) : (
                <div style={{ textAlign:"center", padding:"8px 0" }}>
                  <div style={{ fontSize:20, marginBottom:6 }}>🎉</div>
                  <div style={{ fontSize:12, color:"#5B2A86", fontWeight:800, marginBottom:4 }}>
                    {t.favoriteThanks}
                  </div>
                  <div style={{ fontSize:10, color:"rgba(91,42,134,0.55)", lineHeight:1.6 }}>
                    {t.favoriteSubthanks}
                  </div>
                </div>
              )}
            </div>
          )}

          <div style={{ textAlign:"center" }}>
            <button onClick={reset} style={{ background:"transparent",
              border:"1px solid rgba(91,42,134,0.14)", borderRadius:9,
              color:"rgba(91,42,134,0.5)", fontSize:11, padding:"7px 20px",
              cursor:"pointer", fontFamily:"inherit" }}>
              {t.tryAgain}
            </button>
          </div>
          <div style={{ textAlign:"center", marginTop:14, paddingBottom:4 }}>
            <span style={{ fontSize:9, color:"rgba(33,31,35,0.18)", letterSpacing:1 }}>
              {t.poweredBy}
            </span>
          </div>
          {/* Disclaimer */}
          <div style={{
            margin:"12px 16px 4px", padding:"10px 14px",
            background:"rgba(33,31,35,0.04)", borderRadius:10,
            border:"1px solid rgba(33,31,35,0.07)"
          }}>
            <p style={{
              fontSize:10, color:"rgba(33,31,35,0.35)",
              textAlign:"center", margin:0, lineHeight:1.6, fontFamily:"inherit"
            }}>
              {lang==="fr"
                ? "💡 Ces recommandations sont basées sur vos réponses. L'expérience finale reste personnelle."
                : "💡 التوصيات مبنية على اختياراتك وتفضيلاتك العطرية، وقد تختلف التجربة النهائية حسب الذوق الشخصي."
              }
            </p>
          </div>
        </div>
      )}

      {/* EMPTY */}
      {step==="empty" && !CONFIG.PAGE_MODE && (
        <div style={{ padding:"8px 4px 16px" }}>
          {/* Icon + Title */}
          <div style={{ textAlign:"center", marginBottom:16 }}>
            <div style={{ fontSize:32, marginBottom:10 }}>⚠️</div>
            <div style={{ fontSize:15, fontWeight:900, color:"#211F23", marginBottom:8 }}>
              {lang==="fr"
                ? "Vos critères sont très spécifiques"
                : "اختياراتك دقيقة جداً"}
            </div>
            <div style={{ fontSize:11, color:"rgba(91,42,134,0.7)", lineHeight:1.8, maxWidth:260, margin:"0 auto" }}>
              {lang==="fr"
                ? "Aucun parfum ne correspond à tous vos critères en même temps. Voici quelques options :"
                : "حالياً لا يوجد عطر يجمع كل الشروط التي اخترتها في نفس الوقت. لديك خياران:"}
            </div>
          </div>

          {/* Options */}
          <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:16 }}>

            {/* Option 1 — رفع الميزانية */}
            <div style={{
              background:"rgba(91,42,134,0.06)",
              border:"1px solid rgba(91,42,134,0.15)",
              borderRadius:12, padding:"14px",
              display:"flex", alignItems:"flex-start", gap:12,
            }}>
              <div style={{ fontSize:20, flexShrink:0 }}>💡</div>
              <div>
                <div style={{ fontSize:12, fontWeight:800, color:"#5B2A86", marginBottom:4 }}>
                  {lang==="fr" ? "Ajuster les critères" : "جرّب تعدّل بعض الشروط"}
                </div>
                <div style={{ fontSize:10, color:"rgba(91,42,134,0.7)", lineHeight:1.6 }}>
                  {lang==="fr"
                    ? "En ajustant la gamme de prix ou la longévité, plus d'options apparaîtront."
                    : "مثلاً رفع الميزانية قليلاً أو تخفيف بعض المتطلبات لتظهر لك اقتراحات أكثر."}
                </div>
                <button onClick={reset} style={{
                  marginTop:8, padding:"5px 14px", borderRadius:7,
                  background:"rgba(91,42,134,0.1)", border:"1px solid rgba(91,42,134,0.25)",
                  color:"#5B2A86", fontSize:10, fontWeight:800, cursor:"pointer", fontFamily:"inherit",
                }}>
                  {lang==="fr" ? "← Réessayer" : "← حاول مرة أخرى"}
                </button>
              </div>
            </div>

            {/* Option 2 — واتساب */}
            <div style={{
              background:"rgba(37,211,102,0.05)",
              border:"1px solid rgba(37,211,102,0.2)",
              borderRadius:12, padding:"14px",
              display: CONFIG.MARKETPLACE ? "none" : "flex", alignItems:"flex-start", gap:12,
            }}>
              <div style={{ fontSize:20, flexShrink:0 }}>📲</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:800, color:"#25D366", marginBottom:4 }}>
                  {lang==="fr" ? "Besoin d'aide ?" : "تحتاج مساعدة؟"}
                </div>
                <div style={{ fontSize:10, color:"rgba(91,42,134,0.7)", lineHeight:1.6, marginBottom:8 }}>
                  {lang==="fr"
                    ? "Notre équipe peut vous aider à trouver le meilleur compromis."
                    : "يمكن لفريق المتجر أن يقترح عليك أفضل الخيارات المتوفرة حسب ذوقك وميزانيتك."}
                </div>
                <a href={`https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(
                    lang==="fr"
                      ? "Bonjour, j'ai utilisé l'assistant parfum et je n'ai pas trouvé de résultat.\n\nMes critères :\n- Budget : "+(ans.budget||"non précisé")+"\n- Utilisation : "+(ans.occasion||"non précisé")+"\n- Longévité : "+(ans.longevity||"non précisé")+"\n- Style : "+(ans.character||"non précisé")+"\n\nPouvez-vous m'aider ?"
                      : "السلام عليكم، استعملت مساعد العطور ولم أجد نتيجة مناسبة.\n\nهذه اختياراتي:\n- الميزانية: "+(ans.budget||"غير محدد")+"\n- الاستعمال: "+(ans.occasion||"غير محدد")+"\n- الثبات: "+(ans.longevity||"غير محدد")+"\n- النمط: "+(ans.character||"غير محدد")+"\n\nهل يمكنك مساعدتي؟"
                  )}`}
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    display:"inline-flex", alignItems:"center", gap:6,
                    padding:"7px 16px", borderRadius:9,
                    background:"linear-gradient(135deg,#25D366,#128C7E)",
                    color:"#fff", textDecoration:"none",
                    fontSize:11, fontWeight:800, fontFamily:"inherit",
                  }}>
                  💬 {lang==="fr" ? "Contacter le magasin" : "تواصل مع المتجر"}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  HEADER + BOTTOM SHEET + MODAL + TRIGGER
// ═══════════════════════════════════════════════════════════════
function Header({ onClose, isMobile, lang, setLang }) {
  return (
    <div style={{ flexShrink:0 }}>
      <div style={{ padding:"14px 18px 11px",
        borderBottom:"1px solid rgba(33,31,35,0.06)" }}>
        {isMobile && <div style={{ width:34, height:4, borderRadius:99,
          background:"rgba(33,31,35,0.14)", margin:"0 auto 13px" }}/>}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", direction:"ltr" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, direction: lang==="fr" ? "ltr" : "rtl" }}>
            <div style={{ width:30, height:30,
              background:`linear-gradient(135deg,${"#5B2A86"},${"#3B185B"})`,
              borderRadius:8, display:"flex", alignItems:"center",
              justifyContent:"center", fontSize:16, color:"#FFFFFF", fontWeight:900 }}>✦</div>
            <div>
              <div style={{ fontSize:13, fontWeight:900, color:"#211F23", lineHeight:1.1 }}>
  {(window.__FF_CONFIG__?.STORE_NAME || "RihaFlow").toUpperCase()}
</div>
              <div style={{ fontSize:10, color:"rgba(91,42,134,0.8)", fontWeight:700 }}>
                {(TRANSLATIONS[lang||"ar"]).assistant}
              </div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <button
              onClick={()=>setLang&&setLang(l=>l==="ar"?"fr":"ar")}
              style={{
                padding:"4px 10px", borderRadius:7,
                border:"1px solid rgba(91,42,134,0.4)",
                background:"rgba(91,42,134,0.08)",
                color:"#5B2A86",
                fontSize:11, fontWeight:800,
                cursor:"pointer", fontFamily:"inherit",
                letterSpacing:1,
              }}>
              {(TRANSLATIONS[lang||"ar"]).langBtn}
            </button>
            <button onClick={onClose} style={{ width:26, height:26, borderRadius:"50%",
              border:"none", background:"rgba(33,31,35,0.07)",
              color:"rgba(33,31,35,0.5)", fontSize:13, cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontFamily:"inherit" }}>✕</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BottomSheet({ open, onClose }) {
  const [vis,setVis]=useState(false); const [mnt,setMnt]=useState(false);
  const [lang,setLang]=useState(CONFIG.DEFAULT_LANGUAGE||"ar");
  useEffect(()=>{ if(open){setMnt(true);setTimeout(()=>setVis(true),20);}
    else{setVis(false);setTimeout(()=>setMnt(false),400);} },[open]);
  if(!mnt) return null;
  return (
    <div style={{ position:"fixed", inset:0, zIndex:1000,
      display:"flex", flexDirection:"column", justifyContent:"flex-end" }}>
      <div onClick={onClose} style={{ position:"absolute", inset:0,
        background:"rgba(33,31,35,0.45)", backdropFilter:"blur(4px)",
        opacity:vis?1:0, transition:"opacity .35s ease" }}/>
      <div style={{ position:"relative", zIndex:1, background:"#FFFFFF",
        borderRadius:"22px 22px 0 0",
        border:"1px solid rgba(91,42,134,0.2)", borderBottom:"none",
        maxHeight:"92vh", display:"flex", flexDirection:"column",
        transform:vis?"translateY(0)":"translateY(100%)",
        transition:"transform .38s cubic-bezier(0.32,0.72,0,1)" }}>
        <Header onClose={onClose} isMobile={true} lang={lang} setLang={setLang}/>
        <WidgetContent onClose={onClose} lang={lang}/>
      </div>
    </div>
  );
}

function FloatingModal({ open, onClose }) {
  const [vis,setVis]=useState(false); const [mnt,setMnt]=useState(false);
  const [lang,setLang]=useState(CONFIG.DEFAULT_LANGUAGE||"ar");
  useEffect(()=>{ if(open){setMnt(true);setTimeout(()=>setVis(true),20);}
    else{setVis(false);setTimeout(()=>setMnt(false),350);} },[open]);
  if(!mnt) return null;
  return (
    <div style={{ position:"fixed", inset:0, zIndex:1000,
      display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div onClick={onClose} style={{ position:"absolute", inset:0,
        background:"rgba(33,31,35,0.45)", backdropFilter:"blur(6px)",
        opacity:vis?1:0, transition:"opacity .3s ease" }}/>
      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:500,
        maxHeight:"88vh", background:"#FFFFFF",
        border:"1px solid rgba(91,42,134,0.22)", borderRadius:22,
        display:"flex", flexDirection:"column",
        boxShadow:"0 32px 80px rgba(59,24,91,0.18)",
        opacity:vis?1:0,
        transform:vis?"scale(1)":"scale(0.95) translateY(14px)",
        transition:"opacity .3s ease, transform .3s cubic-bezier(0.34,1.4,0.64,1)" }}>
        <Header onClose={onClose} isMobile={false} lang={lang} setLang={setLang}/>
        <WidgetContent onClose={onClose} lang={lang}/>
      </div>
    </div>
  );
}

function PageView({ onClose }) {
  const [lang,setLang]=useState(CONFIG.DEFAULT_LANGUAGE||"ar");
  const t = TRANSLATIONS[lang||"ar"];
  return (
    <div className="ff-page" dir={lang==="fr"?"ltr":"rtl"}>
      <div className="ff-page-bar">
        <button className="ff-page-back" onClick={onClose}>
          {lang==="fr" ? "→ Retour à l'accueil" : "→ الرجوع للرئيسية"}
        </button>
        <span className="ff-page-title">{t.personaLabel}</span>
        <button className="ff-page-lang" onClick={()=>setLang(l=>l==="ar"?"fr":"ar")}>{t.langBtn}</button>
      </div>
      <div className="ff-page-card">
        <WidgetContent onClose={onClose} lang={lang} initialStep="questions"/>
      </div>
    </div>
  );
}

function TriggerBtn({ onClick, lang="ar" }) {
  const [hov,      setHov]      = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [pulsing,  setPulsing]  = useState(false);
  const t = TRANSLATIONS[lang||"ar"];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive:true });

    // نبضة خفيفة مرة كل 20 ثانية — مرة واحدة فقط بعد 5 ثواني من الفتح
    const firstPulse = setTimeout(() => {
      setPulsing(true);
      setTimeout(() => setPulsing(false), 600);
    }, 5000);

    const interval = setInterval(() => {
      setPulsing(true);
      setTimeout(() => setPulsing(false), 600);
    }, 20000);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(firstPulse);
      clearInterval(interval);
    };
  }, []);

  // حالات:
  // 1. فوق الصفحة → زر طويل (pill كبير)
  // 2. بعد scroll → دائرة صغيرة
  // 3. Desktop hover على الدائرة → يتوسع بنص
  const isExpanded = !scrolled; // طويل في البداية
  const showText   = isExpanded || (!isMobile && hov && scrolled);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position:"fixed",
        bottom: CONFIG.TRIGGER_BOTTOM || 24,
        right:  CONFIG.TRIGGER_RIGHT  || 20,
        zIndex: 999,
        display:"flex",
        alignItems:"center",
        gap: showText ? 10 : 0,
        background:"linear-gradient(135deg,#5B2A86,#3B185B)",
        border: `2.5px solid ${hov ? "#8A5BB8" : "#5B2A86"}`,
        borderRadius: 50,
        padding: showText ? "9px 18px 9px 9px" : "7px",
        cursor:"pointer",
        boxShadow: hov
          ? "0 6px 28px rgba(91,42,134,0.55), 0 0 0 4px rgba(91,42,134,0.1)"
          : isExpanded
            ? "0 6px 24px rgba(91,42,134,0.45)"
            : "0 3px 16px rgba(91,42,134,0.35)",
        transition:"all .45s cubic-bezier(0.34,1.1,0.64,1)",
        transform: pulsing ? "scale(1.08)" : hov ? "scale(1.04)" : "scale(1)",
        overflow:"hidden",
        direction:"ltr",
        whiteSpace:"nowrap",
      }}>

      {/* Logo */}
      <img
        src={FF_LOGO}
        alt="RihaFlow"
        style={{
          width:  isExpanded ? 36 : 42,
          height: isExpanded ? 36 : 42,
          borderRadius:"50%",
          flexShrink:0,
          objectFit:"cover",
          transition:"all .4s ease",
          transform: hov ? "scale(1.05)" : "scale(1)",
        }}
      />

      {/* النص */}
      <span style={{
        fontSize:13,
        fontWeight:800,
        color:"#5B2A86",
        fontFamily:"inherit",
        maxWidth: showText ? 160 : 0,
        opacity:  showText ? 1 : 0,
        overflow:"hidden",
        transition:"max-width .4s ease, opacity .3s ease",
        letterSpacing:0.3,
      }}>
        {pulsing ? `${t.triggerBtn} ✨` : t.triggerBtn}
      </span>

      {/* Pulse dot */}
      <span style={{
        position:"absolute",
        top:3, right:3,
        width:8, height:8,
        borderRadius:"50%",
        background:"#8A5BB8",
        opacity:.85,
        animation:"pulse 2.5s ease infinite",
        border:"1.5px solid #5B2A86",
      }}/>
    </button>
  );
}

function FakePage() {
  return (
    <div style={{ minHeight:"100vh", background:"#0a0608",
      display:"flex", flexDirection:"column" }}>
      <nav style={{ padding:"14px 22px", borderBottom:"1px solid rgba(33,31,35,0.06)",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        background:"rgba(0,0,0,0.4)" }}>
       <div style={{ fontSize:15, fontWeight:900, color:"#211F23", letterSpacing:2 }}>
</div>
        <div style={{ display:"flex", gap:18 }}>
          {["Accueil","Catalogue","Contact"].map(l=>(
            <span key={l} style={{ fontSize:12, color:"rgba(91,42,134,0.7)", cursor:"pointer" }}>{l}</span>
          ))}
        </div>
      </nav>
      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center",
        flexDirection:"column", gap:14, padding:"60px 24px", textAlign:"center" }}>
        <div style={{ fontSize:10, color:"#5B2A86", letterSpacing:4 }}>DÉCANTES · NICHE · LUXE</div>
        <div style={{ fontSize:34, fontWeight:900, color:"#211F23", lineHeight:1.25, maxWidth:500 }}>
          L'Art du Parfum<br/>
          <span style={{ color:"#5B2A86" }}>بأسعار في المتناول</span>
        </div>
        <div style={{ fontSize:13, color:"rgba(91,42,134,0.7)", maxWidth:360, lineHeight:1.8 }}>
          أكثر من 235 عطر أصيل<br/>Décantes + زجاجات كاملة
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  ROOT
// ═══════════════════════════════════════════════════════════════
console.log('FF_BUILD_2026');
const STEPS_SENT = new Set();   // questions already reported in this tab (quiz_step, 022)
window.track = async function track(event, data) {
  try {
    const cfg = window.__FF_CONFIG__ || {};
    // ANALYTICS_URL = a script that only records events (the RihaFlow site); it needs no store key.
    // Without it, the partner widget keeps its original behaviour: SHEETS_API_URL + store + key.
    const own = !!cfg.ANALYTICS_URL;
    const base = cfg.ANALYTICS_URL || cfg.SHEETS_API_URL || "";
    const store = cfg.STORE_ID || cfg.STORE_NAME || "";
    const key = cfg.STORE_KEY || "";
    if (!base || (!own && (!store || !key))) return;
    const extra = {};
    if (own) {
      try {
        let sid = sessionStorage.getItem("ff_sid");
        if (!sid) { sid = Math.random().toString(36).slice(2, 10); sessionStorage.setItem("ff_sid", sid); }
        extra.visit = sid; // anonymous per-tab id, to count visits without personal data ("sid" is reserved by Apps Script: it answers 400)
        if (window.__FF_STORE__) extra.shop = window.__FF_STORE__.id; // visit came through a store link
        const utm = sessionStorage.getItem("ff_utm"); if (utm) extra.utm = utm;
      } catch (e) {}
    }
    const params = new URLSearchParams({ 
      action: "analytics", 
      store, 
      key,
      event, 
      ...extra,
      ...data 
    });
    // Phase 3: RihaFlow's own site records events in Supabase only; an external widget keeps its own endpoint
    if (own) sbTrack(Object.fromEntries(params));
    else fetch(`${base}?${params.toString()}`, { mode: 'no-cors' }).catch(() => {}); // blocked (ad-blocker) or offline: ignore
  } catch(e) {}
}
export default function App() {
  const [open,setOpen]=useState(false);
  const [isMobile,setIsMobile]=useState(false);
  useEffect(()=>{
    const check=()=>setIsMobile(window.innerWidth<768);
    check(); window.addEventListener("resize",check);
    return()=>window.removeEventListener("resize",check);
  },[]);
  const [run,setRun]=useState(0);
  useEffect(()=>{ if(!CONFIG.PAGE_MODE) document.body.style.overflow=open?"hidden":""; },[open]);
  useEffect(()=>{
    window.FF_OPEN=()=>{ setRun(r=>r+1); setOpen(true); };
    window.FF_CLOSE=()=>setOpen(false);
  },[]);
  const closePage=()=>{ setOpen(false); window.FF_ON_CLOSE && window.FF_ON_CLOSE(); };
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');
        #ff-widget-root *,#ff-widget-root *::before,#ff-widget-root *::after{box-sizing:border-box;margin:0;padding:0;}
        #ff-widget-root{font-family:'IBM Plex Sans Arabic',Arial,sans-serif;}
        @keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fade{from{opacity:0}to{opacity:1}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{opacity:.9;transform:scale(1)}50%{opacity:.4;transform:scale(1.6)}}
        .ff-opt:hover{background:rgba(91,42,134,0.08)!important;border-color:rgba(91,42,134,0.38)!important;transform:translateX(-3px);}
        #ff-widget-root ::-webkit-scrollbar{display:none;}
      `}</style>
    {/* <FakePage/> */}
      {!CONFIG.HIDE_TRIGGER && <TriggerBtn onClick={()=>setOpen(true)} lang={CONFIG.DEFAULT_LANGUAGE||"ar"}/>}
      {CONFIG.PAGE_MODE
        ? (open ? <PageView key={run} onClose={closePage}/> : null)
        : isMobile
          ? <BottomSheet open={open} onClose={()=>setOpen(false)}/>
          : <FloatingModal open={open} onClose={()=>setOpen(false)}/>
      }
    </>
  );
}
