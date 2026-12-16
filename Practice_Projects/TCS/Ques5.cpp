#include <bits/stdc++.h>
using namespace std;

int n, m, T;
char a[25][25];
bool allowed[25][25][26];
bool visited[25][25];

string answer = "";
int countPath = 0;

int dx[] = {-1, 1, 0, 0};
int dy[] = {0, 0, -1, 1};

void dfs(int x, int y, int t, string s) {
    if (countPath > 1)
        return;

    s += a[x][y];

    if (t == T) {
        countPath++;

        if (countPath == 1)
            answer = s;

        return;
    }

    visited[x][y] = true;

    for (int k = 0; k < 4; k++) {
        int nx = x + dx[k];
        int ny = y + dy[k];

        if (nx >= 0 && nx < n && ny >= 0 && ny < m &&
            !visited[nx][ny] && allowed[nx][ny][t + 1]) {

            dfs(nx, ny, t + 1, s);
        }
    }

    visited[x][y] = false;
}

int main() {
    cin >> n >> m;

    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            cin >> a[i][j];

    cin >> T;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            for (int t = 1; t <= T; t++)
                allowed[i][j][t] = true;

    int I;
    cin >> I;

    while (I--) {
        int t;
        cin >> t;

        int x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;

        x1--; y1--;
        x2--; y2--;

        for (int i = x1; i <= x2; i++)
            for (int j = y1; j <= y2; j++)
                allowed[i][j][t] = false;
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {

            if (allowed[i][j][1]) {
                dfs(i, j, 1, "");

                if (countPath > 1) {
                    cout << "Not enough clues";
                    return 0;
                }
            }
        }
    }

    if (countPath == 1)
        cout << answer;
    else
        cout << "Not enough clues";

    return 0;
}
