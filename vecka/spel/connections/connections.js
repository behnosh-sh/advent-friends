// Connections, veckokalendern 2027: rutnäten och logiken, utan något som ritar.
// Laddas av index.html och av testerna (node). Reglerna är desamma som i decemberns lucka 3 (spel/connections/).
// Ett rutnät: fyra grupper [kategori, [fyra ord]], från lättast (gul) till svårast (lila).
(function (rot) {
  var nod = typeof module !== 'undefined' && module.exports;
  var g = typeof window !== 'undefined' ? window : globalThis;
  var Hemlig = nod ? require('../../../js/hemlig.js') : g.Hemlig;
  var MAX_MISSTAG = 4;

  // Övning: decemberns 30 rutnät (testsetet och poolen). Vännerna har kunnat spela dem sedan 3 december.
  // Förvrängda ändå, så att Behnosh kan öva utan att ha sett facit.
  var OVNING = Hemlig.las(
    'TQTQBicb9paT/AYaE5LMrlM3X/sJHl1/R1h4zQWhi4e41WVSFB673jvqToT/xPBBIQ1P8dbHKyBk6P8JZtPGY1ntVSe145Oo7WsA' +
    '91SHVIgRLEG9uYRUP3770aaS6KJ6uQ6NOyWoF4NHcPR+TktWVHw3ELB3Jt1Kq+OxW08GzpRG61dzQ4XBf51Ghj9cxNqReXnrs1Bw' +
    'PvZi/y0/7sYZTQleqJhWHpiWTv8koNAUBhXoye76Equz+uAEYy2j5f9NHqMl0jtXJZ4fSnPL93aGMh5mTaphXy/Xh/2XoZs+LtjQ' +
    'ZWSPnTn7mm5E7Wom/FJkYngd2RncLgdKPXdhVFDEVtLHX9HqfmvzIf7scRs0/EkY0fY6X0PQC5UNaZYNkTgGxWi1IrrAOY210vj5' +
    'FuTr8VeLsktAR6mIotiYXSlVLQnbJu/CzX9OCLzH8o3O0Z4T3skXq2fJBefTXIBpFdx0wm1tGPusPdqp/+ZY4Y9Q8vBGJRGGsAaZ' +
    'BEqNrCCqZ4h6Y7LPGelO1RfjCRirZAZB+zNFcUoDmsoh24AVbZzrxZ4PjpmcjLLiVxq1PVfoCP2+pugIQmKPC4ahsfjyxiN5eKiX' +
    'BrVztuv4EYXZkpRv2NFA/FZilkisdAaTmcg6KhnwkZ52pLnX0rcpw0Buh0Ys+GBNYKZ3tNbeIRIz0xd0DtneprjJJ2FjyMVdsIuR' +
    'zEyR2DBT4a3QbQeHghCFT3ODXLYejoU5Tx4aCV4Reea4K12EfQC20tAWAJfQ4Mrjjd39Vs6q61tpHHiqNrZf6S1VC28p95BYGKeH' +
    '51DfVlBi+S9CvXVpudSqVBFQQw2VlSLH9/D+ZCbVvZrSCQa0q+ddwO/YKNd1mzy+kXSNNjPrX2a9kEVhp3I/7Mw7E4L5Cl+sQ8bS' +
    'd1uTCulRSeopaV11S9DDKJMYZuJ+bkIfQ7wjS4R9UJgBzlP3hTU71D6YcPMlfzJAoqxs7BLeN1bN+5YMh2DiUuUeDw93g1iHj32P' +
    'aw7H8sw117h6r2+SXUGMCP8dNj4MubFqBFZG5mxaycmEdea47NGVOcolSNXYwTtgd1z1RqaZtB87DPjT6CMktQBojKyvenyOa6qr' +
    'Tmehat93ycV4ReAgqMhQmpIImel615GR77j+kE1rhXjpEQTklWrp14acQRNE4J+v4LHFG6wNtA+/4E1cOjWQ26EXZYwscHvOQAY1' +
    'pxcor9LHedG3STQxjSK/q6QVSq20XW0ku9B57NLSIhDH7tHCIzVQ+r+T1xn08fVX+gGn/xWS7eNGF+psxmC9G/08imZU5Y8Av/Ja' +
    'YKesM/UX/RrpfD6KosMoT8IK70/pDB7rVAwmAFEjPdcOMWrG2NvVtFUh7wmGkx2C5sBFOlc/x5fuQ1uu8Yw3AQRkMJJH5eWdeyCh' +
    'U952xVkOSiCVyqrU4ejaXRObPcspVmNlexHc/HlvHGG5jBShUn4kZNycNeQJIlVHZZSIoCIzm1WchIuyLRNyB5AAMek8RP9je+AG' +
    '7p7uCWTN2i6Q22FXM848cYRrNl0wYEIav3bUQjM5b0FyRARWhSGwuJZBpHYTgP5W+kVXPKaKtoWzh798CQKLNmpH9Y5ay6OqUS0p' +
    'yGYU7kBX5fseADsDuUqSJaB69/EIizMstaJYl2EbdV2HffrZdljziNTIeD/8NGKMQIfoJT88AP/F/Dg3c4hCl4+Gt+WPF+Yz6yX0' +
    'XBQtjFLjt8JMofRHJXJTXjLzmGKVrKOmld4fqi8nYyVuUflLpWqJpMlx21/BKUw/HKUZZkG++FgOaurFHtvbWIslrze59vyebQE5' +
    '2m4P3czynd2G1wcsXGr9d07xy2b74CsEq0gqfVgbyvNyf+04q7wZG2XXVE7oYLAkvNJzszruLra21p4OZqgXI9xU86d5Rm1USg4X' +
    'mbsLTBxmkfVLdGiTXKyX9BFPQRmIDsvpVF5L+DlLT6RaoBsYWxKJK9eex4hNgt0qTfS+0DPa/sLhhXohU1nAWMYB0Y/7vDfZwMEz' +
    'aRJmP5cPH2tH9R95MXg3+wZIJqYDaEhp0XVfb/pCpJUs/GapjexnWg1XsCHJnQ3vobRWs6CgaQ6C0eVHyJRhavwxBMKxcK2Yk3qb' +
    'WN7jKvVgxj9YI90mS5EA4xYH7sROj5TKbNNaMnBexr0vPMBsGGGeG916wwfBNYzthR5h1Mpd9YgwvHfj/t15rNKPQrbj9+MDnj0A' +
    'g4moB0NCDrCUWco/9JLdrU3gzPOe7JShMNno6q8szOc70j1fxs1c4jDgoKenB+yhJwGgUDing2yP1oTGMP/uH6beSuc8TWod0MWy' +
    'g7Ykctu3rlDDit0nG0ldVzI3Frx32yaXdHuABzVGbRT2d0+Nv3nJHv34dkilTihVH/hFU0r6W7BeYDwcdTOPkeArUERW05+MGUrD' +
    'zIcI8fXANrJBjfsTXMfnRZ599+BUQxabqhwt6Hc9RuLj82sJJKtdjbOrp9TeHDTAckKwTgQIL9oxUe1/ccX+/Wkata/Cx5sI0a9z' +
    'k6QmF6qPj2s7HMBFIlCX2vk/fFaTFyfJ7U8Repi6164bNuN0H1jfYg6B9mwmWs8M1aeEtU97cvj4aw6BdW5vo1lyjlabC/JTKDYf' +
    'lPcbVO/4FFEFKNQdnWnOPBaqbhSW+k0D8ih+k2CRLFEcSjLgNi1SOrhjeCNWy8BgqJNrw8xiVgW6deoPh3JnGhvbq04LafOZm+AL' +
    'b928UqS9RpJfVS5r9QDJqjK9iQ729sBD3JGBt+rUtbTxBr+KPG/XYRz6sALLyBU4i3+6u316WlwXy6P0dtbkRe4B15FFjZ8mBa1U' +
    'voejextSua86SOYAhGLyr1YHhRmYFr4cYBoK0L3qQw6I2kTFGlDqpNk6KUsgpQD59CAh8viv1l0UjU/LHa1FZMJD6+C4TpW8hRPm' +
    'vY8+xfwUNfKXwjKrwmLufgZSEZupOvWg3sL9d46dyc1Nn31WrrUWzCBuW4xTX4GwtSYpntgbDp0Sxa8HkN5M6J1ltdjMlOyMPCaH' +
    'i2sw50q03z1BREC+H/2h6J2b+zcqHifcY6Mh9mKtEE4g49IAFZPprR4+rH/4o0DPiiLM4UYU9OWG3POv1fMFM36rw4mNTA1GCuXn' +
    'Ee7aXEKWiKwHPQcwCbsU7/XyWJRzs5gu9EyqYuMdpfP/vvPw3knrO4zOScaslcDwL0DZvVvWYrN926JRIpDEKNINDs8/zvC4dxWp' +
    'LXLAM22VAxNf7tuJJVvD6qYFwAQrqG5G2n2sDeN0zt1BVctguJVGFktIPqOxeIkoYfgjnhc1DR6DbP+Yed1ilV3AqMlxjuL1HmA5' +
    'aceYEtvG81r/WZqtdR4GXg1jr4fbNfGEPChVaRbiB4LOVnBCvvsP1O/bJMfanfpKbVTTvCcKSoj+jeNL5BEIea+UNyLxTSlTG+8S' +
    'gOQUJsPRe1do7m2ktO2ehF5Pz4Ypxjf0UyzegO77C6UfEIVMWSBVmi62kuMdABNK1ZW3MkrlXHHsfLX211wQTy0Tg3/ArgnBYYLU' +
    'Jr66RR1p4OzoD/VFu50tsO2T+cWB8QnUlSO7obmMPW2ApvB/Q+n4hugElzqLZlJgbst95ioOFJtgLeRNioI0NQ1b9qzr+SEm9p2H' +
    'umoqqm3FfY2vSGWzi+nOzUg/oM/+X9hjbt38RISQ8U3JkUrdRR6d/HvzKxOIp2VnZOeeYx6bb4hYXDtOp1Sw0PJ0cNrXfGGk/O8E' +
    'XNKfOe3CZloW9aMQP3I5drEXljENwWZesZ8W1R+emn0wH7SZSR9gn5gY3o/Yvbg/HmHlviOvqtSAkUSS7HSlwFoQYDDK3AOL9HrK' +
    'TV3bLLdyZYNdlLa62yQRyweaM/1vxQAEYOH4wn7ibgW+dUBTjl9DbmJhwcM2sZJQiSiDJuREePO13QamH7mV8S3vjtEUegu1Fbnf' +
    'o9TWIMT6vQlPamqaCrwIQRC0dyfnuUMsfkaHv6d6Mv7X3yUFStyyEXMsw3V3WpmGkpQkbljPllUodg6vfNsSbUrtitUDFObA9U3Q' +
    'xIYz3aw1PLiyJB7LnDEZuUYJPCE2tnfHSewZvKrq1buwLmkcPY2g2m3McoBxhoI6lqW8GvPpZq6zgikXJyOIrWprbObbzHou61uQ' +
    'fmKKPTzARoEYRAhC3WYc4MjJSkhvqvSLLbFwhm25ksk+EhouNOhZbpyUoyIkmNaLJgzDheWRdw7vTW2muSh52bPHohIYqUQbStuW' +
    'S762h/4avH6C9hr64WW/hv21pjyjKr/0wI3geeAr/SM3D8Hq0mGV5fJxoDJwLSIcovAmXwhvBn4DB/Mxj0o0EKV0lUeXQxpecV5N' +
    '5bb7vr3fPyHOrrcHyKND724dWlluM2SsW9mYbaBKv7TfA0RQN6QsTrS9inX5YtgWJxZQ02U3sR3DNuge0xXxFvcwBb+3EHhLaR7b' +
    'VxVZy56r/0abj6rl7xLtWJg5airuDTYsZubZlYPWSxoRhMTK2e1OPPeWhQh8At5fYW3gMXyWGGxT8ntji8OHX37s6qVVBgmDHLLD' +
    '4d7fZ2jqTceOdeJz8GiPu9RYwBIN+LiGCJn5OpjqmuIeyTuO7M7gGVBHDk5UA2lilmNgqZs48RoTn+jFnZFodvpQmwYV8bbqq+2T' +
    'rcKrbO+m9ahu61wvHDhrOB5uE7190qAASCSUko2JiUsvSs21hg/pgO1BU9+G+080YCxE0XYDaLzeLOTvpyb1gLHaNzpgz4NKbUxB' +
    'WL3r8GSZWALDI7ykOkCHx8wQR/mXdq0KpB0L842QY1/ZeinrkDCAOEDE+z+U0sWqDiMa85mM7aJDRdsYATVJQPodTuI+fYCfGkfB' +
    'SPzTOhoFV2LhvEW4Qy0pQCiSGJzirXJ/dB6xn5WGQjYUqkMrh5vA8FvQ/v26g8MdFq92230lVNRvqP6o1Peu9/oq9J3jOb2BXxrW' +
    'F1PqsJ0u/409+gyw3pGEQbN6IODdaixc8+hgvMYwbVd9dZVP7WFLq5yRjU/mjFfqI5dstkXmUq6GYarhfSgj45KtwX00pwZ80SMg' +
    'liqWCzNoRoib1OgXVah1hnWtHOGRnxwT5uogJZp9ycostrvHXuEE8GDZYSz87wY33wAcmjdgUA3lLyq1U3aJ/wmWPcwoc1ARg9sv' +
    'u0e1Q30wPoqt3TMsxuYFktLLlQj2zD0dBWeBDvT1HR3o/Q62UZCLnXvvqC8RXpRMqyFb0F4R8s+Jt8SnoZfr+lK8oYqLT3D43EvP' +
    'NCF5ZJKVhk9MANk0v3wWuVnYjPb+wWkwFvBIXQ7wBh9e5yqAobMozC5OfT+QKp7mZP/pjBv1eqUl086lO9y+Eyl8ND1u/KJov3Ho' +
    'dDzXcRYJEnsplgeCkxIggy6jB7jxKPLEHebtUZaUft32OMI4yfQInqBLNJ31wq76htfIjj3FTasrUxkwuiu0lrQ9N4tLhKp5BXPr' +
    '3zzOD3gySZpL8pinjzQMpYwoZt7ZG/PbIiyr5A8rlzB/xyO24dbdVMYSd+iqWY/RI8nMd1qR5qkrJx9nL9+isL4xyB9IEjxQ/871' +
    '/usfpF7jIZMhAIW1s/9EFVDke1T/wcpcagecxELOg3YsHNVHQ/vPOBOucC7H4MimN/309PmelIM992/qGk1N76cY2KZJame4pGn/' +
    'rdg217v0Vjhs/uNnXTqAEFV7P8FPKsFFH2JOYOHZTL2t0bqEQLXIuuR5/Q33xgraJYYomQG1UD+qOjmLPrlKTskBAzhDOJC98UJw' +
    'ASgm5umYKts9MhG+Ip5HfcpTr86Er5wjVXSWfjQEcN4Q0IVY29aOFPvWwWMya0zCliJT8ZUM2rfE54AQxf6QW6ts0PBNSRuErbmR' +
    't6yDBxLYdvrbWx0gr7/0kv/Z1P7AfSZX1PNLZO3ru8wPrgbSnhz9Y9jdEwruP5Rkx5xmN8+BQcymP6CdlYYCj9/Ecj/WNoVCSsuU' +
    'JSbSbTWB8xZO6pOY6g9e05BPS5xmOcvSvAH01q/qI6G6cyNFg4DxZpxcP9gwQdX2QUV5xNDRrfz2MwHCEfe+M6lZxxK/oq0W59T2' +
    '8BuJK9O50n8rd9EuBeD+bydRPrG2zReIvlbjOeRjZwtsFWevhqqdxNzh+Gnbp2x8Ps6Hirc+fCr/wbb4noQppK3RQBUH2evgMYf5' +
    'be9sf44Mjn+fTIUvTuj0Rfp3Oulq6n5EpwMbIcAffbXaDxEM//f4qbPMoW07E572T8vqOj/86XNhrc2YU/bgx4soq8RKO71vZ09p' +
    'eUcFyhc0kW94WXLOsaNGp7kYD+hLUfPpuKWdcU/OXAy6yB6A0EJa7GJDA2UflWS9Nern6MHpi0Vw/AO6eytntk63FyFZHD2yDCSD' +
    'bNk9D0fDsqz9rHW2gZNLHsfEAMDk6hDo51qAHF68TjyRnTRrn4V0ZCxPqRZ22kj6+ejx4Y51uG0SWJwvtmPa0FCq8v5Vv7tpRRsv' +
    'bxoZOCca4b+mYO8Hxh7n/oXnkQD7moHsrZd/5YsX2zj79Z/TpTO0qJc6sKkAsTN+7F/FVHFPG+H7qgpPc5mXqxj+1zci1IWAZd1r' +
    'BpKeY2+pRsBqVxsUPyIASohIwiJ8u610XGm2Cbi4c9CC1jr+Sa0+WIOf9QhrqNxKZNZ6984gr1jHZcLfmJ4BeTAGN6X/ySgBG1c+' +
    'H369BiGM5dOdPc1GsrRGThWtbakBc27hQioRyz3qigGSoS62FdkNNWKFRtpwfDwT0ck+Gah3LN9a4U8VnHVTStijSVXlSn+9LVuf' +
    'puzb26v8Nbz8qQBQim/mHBQy6WzVEdPvS6oa3gGv/xx1aNAnCKpDIZGINsqfzdu9eYJYwncsqRCGe2HsZhU35rZZAs5WTiROEo/p' +
    'Szf47BxACMDErn1BBMIGAzqaoEkDdL8K2B5KqGem8jT7spDHitDt06U+rbdENuKl649Q2dVxNkzbFsNgCpNDoPMo30ZQu/TstASZ' +
    'xRApU4IXgFpZwdBQP8XaLT9/zTHe1rptpQTLgqET3xBH6lGgXI9n0qMN2TPXqBjHBBjV87sllG/PHYqIdH40l2Y3+SJ79Y7w7lHQ' +
    'zyWjFRfNoKC4sDHdTiFkYkT9h2EE7EvbB2HLXsiZ95d56Z1p3YuWEOuKTNCM8fTnijiLcbtIYtE3ToXsDY8Mw2xUI1/ALpNCI9MA' +
    'JQrjZjy2mCoRvB0zP6Yc0XQYliQz9+hAL8QtxES3KZI1MIwhF8yKeeG4HttK1k7i6+8iCLHb92SoihWA4+LA+0zEhpVyxjxtxUS9' +
    'Yn4Fzd20ziB9VR+wtOCIre4g2HFLuOXOlWczgu873wNfiJ9+eldInHIW7l5Kq5gfXnxMEjSlDPSkG9wIvrBoU+EBFmu4xVBc374R' +
    'OtOfc8JIdEJgHZaKz1cRSZnMAR+kuEhxb5/1BaFxZI7o18rJIETHotFUSjWGz+gtyD7NJBALnKlMbMniuK7MELrSWWE/Mc/VSURF' +
    'QoU57EUtMGYNIH9ruQRZCf2mLTJP18dJhbMjf5tpSPiw0ZzY/LJWhMbHtbm5mHba792BNIGpmxN3n0bFHg+wHHma4XDKsnNDSaiH' +
    's8GMXCEF+A/j2ongAgzwxXC/rJr4Z1UiGJLjy9UvH8pRY/agmF+TSzxXrq5OhlZgZ9kXn0VGR7cvuzTYO4+1Pgors1ymsdNuM3Gz' +
    'hQO1KXCG9SpEpXxFd5Y2ne/VdmwuHw2BWHT8sgoyT1rn2U0Qgsg5p6zFWyjDWK0UQDKaeQGISXxfoFUyhYyFV+zRjhTv9kC2z+dA' +
    'a4NK78p8+Ir/bh2b2QlUkpgja5Q9LYIWMMb4FBfz0BtZeIy6xaDDYReWkN0S4wkxtIXYYXdV/jRk0oykmJtDzjXpnZe7JpSJ0RD+' +
    '5y3aLz1qFHzaSqFBxaDFEeDojliUE+fzI8HUkwM2dsKhaCTXgfNFyW0gQZNcZ14nhwqfjJWT7qskE8GoegPN3Q87326wFjLN5lr6' +
    'p0m0Ib7HbGmaiJaIUA2yijxkWrlahvr6I6TveDf9wNHKkrKh6tZBBDqci+WN5s+f3d866+PXcAqU+OezgO0ODgWp8zyeZQ/00700' +
    'VPL+BFxrQKvFbYLFA6GJkbQqQKoyLiEdV5Qt/pnpLJcQwyPhuEAt65AeE7xV1WQLxVv7he0Myq3jFFxvJW31uv1vMlQWvYCvw4Nt' +
    'hP/4M75vlO5zixwpU9gAlAwSbEdHhAhKB7S6O6SEQz8/SFnhjY3NwVDnld8XKQhlJiQMElshDDfNPozbwzt45qoHD/AcWSyhBqkK' +
    'A4oeKMW3FUIGuNK6D9RJ4UUQ3ORu8WzO6aty4j1sF/1pnxjSoXeSsfh93ewv8N/oSsldFt4ieEkTYKyIJLactUSsJbFs3t4peSPr' +
    'b6O+w4yAAGJNSN+tmawh50Ikf9o+xIGy7NbuiA6NuYZKSxfyZFD26PZz1Q=='
  );

  // Veckans rutnät, nytt och valt i hemlighet med valj-rutnat.js (samma för alla). Förvrängt, Behnosh tävlar själv.
  var VECKANS = Hemlig.las(
    // VECKANS-START
    'TQSpaQoA+5OEv1NhQr/ghWRmUfURc0t6Rk0fwwvKjYewsQw1YnvXsSflOJaNzdERfkotwPD/EBlTuYB4Eaqnf3TXbw6Tl8btu1Nh1X6veao7fU+zsOlFOBKS0c7x8Ldyu2mYKU7RGf5bbpdGfnkSWnIvfbtuIKw1q/ytLjYIs4xWxHI6CoWgZe9aglMjtdSJDnaWwAFeH8dPjkRG4KYGXAVbzfFWFIroUf9X3cMoMT+4x+DmZbbU5p91'
    // VECKANS-SLUT
  );

  function gruppFor(rutnat, ordet) {
    for (var i = 0; i < 4; i++) if (rutnat[i][1].indexOf(ordet) !== -1) return i;
    return -1;
  }
  function arRatt(rutnat, gissning) {
    var grupp = gruppFor(rutnat, gissning[0]);
    return grupp !== -1 && gissning.every(function (o) { return gruppFor(rutnat, o) === grupp; });
  }
  // "One away!": tre av de fyra orden hör till samma grupp.
  function enIfran(rutnat, gissning) {
    var antal = {};
    gissning.forEach(function (o) { var gr = gruppFor(rutnat, o); antal[gr] = (antal[gr] || 0) + 1; });
    return Object.keys(antal).some(function (gr) { return antal[gr] === 3; });
  }
  function misstag(rutnat, gissningar) {
    return gissningar.filter(function (gs) { return !arRatt(rutnat, gs); }).length;
  }
  // Medalj bara om alla fyra grupper är lösta: guld 0 misstag, silver 1, brons 2–3 (som i december).
  function medalj(losta, m) {
    if (losta < 4) return '';
    return m === 0 ? 'guld' : m === 1 ? 'silver' : 'brons';
  }
  // Jämförbart värde, lägst vinner: misstag först (fyra missar = 4), sedan sekunder. Som i december.
  function varde(losta, m, sekunder) {
    return (losta === 4 ? m : MAX_MISSTAG) * 10000 + Math.min(Math.round(sekunder), 9999);
  }

  var C = {
    MAX_MISSTAG: MAX_MISSTAG,
    OVNING: OVNING,
    veckans: function () { return VECKANS; },
    gruppFor: gruppFor,
    arRatt: arRatt,
    enIfran: enIfran,
    misstag: misstag,
    medalj: medalj,
    varde: varde
  };
  if (nod) module.exports = C;
  else rot.Connections = C;
})(typeof window !== 'undefined' ? window : globalThis);
