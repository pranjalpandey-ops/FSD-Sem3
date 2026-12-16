#include <bits/stdc++.h>
using namespace std;

struct Cmd {
    int a, b;
    string d;
};

int main() {
    int n;
    cin >> n;

    vector<Cmd> v(n);

    for (int i = 0; i < n; i++)
        cin >> v[i].a >> v[i].b >> v[i].d;

    // Sort by existing cube, then new cube
    sort(v.begin(), v.end(), [](Cmd x, Cmd y) {
        if (x.a != y.a) return x.a < y.a;
        return x.b < y.b;
    });

    // x[cube], y[cube]
    int x[51] = {}, y[51] = {};
    bool present[51] = {};

    // Cube 1 starts at (0,0)
    present[1] = true;

    for (auto c : v) {
        int nx = x[c.a], ny = y[c.a];

        if (c.d == "top") ny++;
        else if (c.d == "down") ny--;
        else if (c.d == "left") nx--;
        else if (c.d == "right") nx++;

        x[c.b] = nx;
        y[c.b] = ny;
        present[c.b] = true;

        // Remove the cube that was at this position
        for (int i = 1; i <= 50; i++) {
            if (i != c.b && present[i] &&
                x[i] == nx && y[i] == ny) {
                present[i] = false;
            }
        }
    }

    int target;
    cin >> target;

    int dx[] = {0, 0, -1, 1};   // Up, Down, Left, Right
    int dy[] = {1, -1, 0, 0};

    for (int k = 0; k < 4; k++) {
        int ans = -1;

        for (int i = 1; i <= 50; i++) {
            if (present[i] &&
                x[i] == x[target] + dx[k] &&
                y[i] == y[target] + dy[k]) {
                ans = i;
                break;
            }
        }

        cout << ans << " ";
    }

    return 0;
}
